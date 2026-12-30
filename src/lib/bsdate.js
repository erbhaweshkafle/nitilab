/* Bikram Sambat (BS) dates without a library.
   Month lengths for BS 2070 to 2088, checked against the nepali-date-converter tables:
   2083 Poush 15 = 30 December 2026, 2072 Asoj 3 = 20 September 2015. Extend the table before 2088 ends. */
const MONTHS = {
  2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2085: [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2087: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
  2088: [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30]
}
const START = Date.UTC(2013, 3, 14) // 2070 Baisakh 1 = 14 April 2013
const NE_MONTHS = ['बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत']
const EN_MONTHS = ['Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadau', 'Asoj', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra']
const NE_DAYS = ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार']
const DIGITS = '०१२३४५६७८९'

export const neNum = (n) => String(n).replace(/[0-9]/g, (c) => DIGITS[c])

/** Convert a JavaScript date (local calendar day) to BS. Returns null outside the table. */
export function toBS(date = new Date()) {
  let days = Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - START) / 86400000)
  if (days < 0) return null
  for (const y of Object.keys(MONTHS).map(Number)) {
    for (let m = 0; m < 12; m++) {
      const len = MONTHS[y][m]
      if (days < len) return { year: y, month: m, day: days + 1, weekday: date.getDay() }
      days -= len
    }
  }
  return null
}

/** "२०८३ पुस १५, मंगलबार" */
export function bsLong(date = new Date()) {
  const b = toBS(date)
  if (!b) return ''
  return `${neNum(b.year)} ${NE_MONTHS[b.month]} ${neNum(b.day)}, ${NE_DAYS[b.weekday]}`
}
/** "15 Poush 2083" */
export function bsEnglish(date = new Date()) {
  const b = toBS(date)
  return b ? `${b.day} ${EN_MONTHS[b.month]} ${b.year}` : ''
}
