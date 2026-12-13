# One-off: converts the legacy elections.html tables into src/data/elections.json
import re, html, json, sys
src = sys.argv[1]
s = open(src, encoding='utf-8').read()
main = re.search(r'<main.*?</main>', s, re.S).group(0)

def clean(x):
    x = re.sub(r'<[^>]+>', ' ', x)
    return re.sub(r'\s+', ' ', html.unescape(x)).strip()
def num(x):
    x = clean(x).replace(',', '').replace('%', '')
    try: return float(x) if '.' in x else int(x)
    except: return None
def sym(x):
    m = re.search(r'symbols/([a-z]+)\.', x); return m.group(1) if m else None

tables = list(re.finditer(r'<table([^>]*)>(.*?)</table>', main, re.S))
def rows_of(body):
    out = []
    for r in re.findall(r'<tr([^>]*)>(.*?)</tr>', body, re.S):
        out.append((r[0], re.findall(r'<t[hd][^>]*>(.*?)</t[hd]>', r[1], re.S)))
    return out

NAMEFIX = {'Hamro Nepali Party': 'hnp', 'Other parties': 'oth'}
def party_rows(body, cols):
    res = []
    for attrs, cells in rows_of(body)[1:]:
        name = clean(cells[0])
        if name == 'Total': continue
        code = sym(cells[0]) or NAMEFIX.get(name, 'oth')
        d = {'p': code, 'name': name}
        for i, c in enumerate(cols):
            if c: d[c] = num(cells[i + 1])
        res.append(d)
    return res

PROV = ['Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim']
out = {}
# local 2022 summaries: tables 0..7
lc = ['chiefs', 'deputies', 'wardChairs', 'wardMembers', 'total']
out['local2022'] = {'summary': {}}
for i, scope in enumerate(['all'] + PROV):
    out['local2022']['summary'][scope] = party_rows(tables[i].group(2), lc)
# local detail table 8
def official(cell):
    name = clean(re.split(r'<span', cell)[0])
    v = re.search(r'([\d,]+) votes · won by ([\d,]+) · ([\d,]+) valid', clean(cell))
    o = {'n': name, 'p': sym(cell) or 'oth'}
    if v: o.update(v=int(v.group(1).replace(',', '')), m=int(v.group(2).replace(',', '')), t=int(v.group(3).replace(',', '')))
    return o
rows = []
for attrs, cells in rows_of(tables[8].group(2))[1:]:
    prov = re.search(r'data-province="([^"]+)"', attrs)
    nm = re.match(r'(.*?)<span[^>]*>(.*?)</span>', cells[0], re.S)
    rows.append({'l': clean(nm.group(1)) if nm else clean(cells[0]), 'k': clean(nm.group(2)) if nm else '',
                 'd': clean(cells[1]), 'r': prov.group(1) if prov else '', 'c': official(cells[2]), 'x': official(cells[3])})
out['local2022']['rows'] = rows

pc = ['fptp', 'pr', 'total', 'prVotes']
out['prov2022'] = {'summary': {}}
for i, scope in enumerate(['all'] + PROV):
    out['prov2022']['summary'][scope] = party_rows(tables[9 + i].group(2), pc)
def runner(cell):
    ne = re.search(r'<span lang="?ne"?>(.*?)</span>', cell, re.S)
    lab = re.search(r'party-line[^>]*>(.*?)</span>', cell, re.S)
    return {'n': clean(ne.group(1)) if ne else clean(cell), 'p': sym(cell) or 'oth', 'pl': clean(lab.group(1)) if lab else ''}
def seat_rows(body, has_prov):
    res = []
    for attrs, cells in rows_of(body)[1:]:
        if len(cells) < 7: continue
        prov = re.search(r'data-province="([^"]+)"', attrs)
        dist = re.search(r'data-district="([^"]+)"', attrs)
        wn = re.match(r'(.*?)(?:<span[^>]*>(.*?)</span>)?\s*$', cells[1], re.S)
        res.append({'c': clean(cells[0]), 'w': clean(wn.group(1)), 'wn': clean(wn.group(2) or ''),
                    'p': sym(cells[2]) or 'oth', 'v': num(cells[3]), 'ru': runner(cells[4]), 'm': num(cells[5]), 't': num(cells[6]),
                    'r': prov.group(1) if prov else '', 'd': dist.group(1) if dist else re.sub(r'\s*\d.*$', '', clean(cells[0]))})
    return res
out['prov2022']['rows'] = seat_rows(tables[17].group(2), True)

out['fed2026'] = {'summary': {'all': party_rows(tables[18].group(2), ['fptp', 'pr', 'total', 'prVotes', 'prShare'])}}
for i, scope in enumerate(PROV):
    out['fed2026']['summary'][scope] = party_rows(tables[19 + i].group(2), ['fptp'])
out['fed2026']['rows'] = seat_rows(tables[26].group(2), False)
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out['local2022']['rows']), len(out['prov2022']['rows']), len(out['fed2026']['rows']))
print(sorted(set(r['d'] for r in out['fed2026']['rows'])))
print(sorted(set(r['k'] for r in out['local2022']['rows'])))
print(set(r['r'] for r in out['prov2022']['rows']))
