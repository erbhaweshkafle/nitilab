// Party colours are for readability only; they do not imply any official party colour or endorsement.
export const PARTIES = {
  rsp:  { short: 'RSP',  name: 'Rastriya Swatantra Party', color: '#1e9bd7' },
  nc:   { short: 'NC',   name: 'Nepali Congress', color: '#1f8f4e' },
  uml:  { short: 'UML',  name: 'CPN (Unified Marxist–Leninist)', color: '#d7263d' },
  mc:   { short: 'MC',   name: 'CPN (Maoist Centre)', color: '#8c1c13' },
  ncp:  { short: 'NCP',  name: 'Nepali Communist Party', color: '#e0582b' },
  us:   { short: 'US',   name: 'CPN (Unified Socialist)', color: '#c2185b' },
  psp:  { short: 'PSP',  name: "People's Socialist Party, Nepal", color: '#f08c00' },
  lsp:  { short: 'LSP',  name: 'Loktantrik Samajwadi Party, Nepal', color: '#7b4fd6' },
  rpp:  { short: 'RPP',  name: 'Rastriya Prajatantra Party', color: '#d4a017' },
  jmp:  { short: 'JMP',  name: 'Janamat Party', color: '#0f9d8a' },
  nup:  { short: 'NUP',  name: 'Nagrik Unmukti Party', color: '#3fb3c6' },
  ssp:  { short: 'SSP',  name: 'Shram Sanskriti Party', color: '#6d4c41' },
  rjm:  { short: 'RJM',  name: 'Rastriya Janamorcha', color: '#e57373' },
  nwpp: { short: 'NWPP', name: 'Nepal Workers Peasants Party', color: '#a3142e' },
  nfsp: { short: 'NFSP', name: 'Nepal Federal Socialist Party', color: '#5c6bc0' },
  hnp:  { short: 'HNP',  name: 'Hamro Nepali Party', color: '#26a69a' },
  bsp:  { short: 'BSP',  name: 'Bahujan Shakti Party', color: '#8d6e63' },
  jpp:  { short: 'JPP',  name: 'Janata Pragatisheel Party', color: '#9e9d24' },
  nsp:  { short: 'NSP',  name: 'Nepal Socialist Party', color: '#ad1457' },
  tmlp: { short: 'TMLP', name: 'Terai Madhesh Loktantrik Party', color: '#00838f' },
  ind:  { short: 'IND',  name: 'Independent', color: '#7a8699' },
  oth:  { short: 'OTH',  name: 'Other parties', color: '#b8c0cc' }
}
export const party = (code) => PARTIES[code] || PARTIES.oth
