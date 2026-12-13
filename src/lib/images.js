// All photography is from Unsplash (free to use under the Unsplash License) and credited on the page and on /credits/.
const u = (id, w, q = 75) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const PHOTOS = {
  kathmanduAerial: {
    id: 'photo-1650817421446-5f7af03031c2',
    alt: 'Kathmandu seen from above, dense neighbourhoods stretching to the hills',
    by: 'Alexis Rodriguez', page: 'https://unsplash.com/photos/Tmzjv7-ELC4', place: 'Kathmandu'
  },
  dialogue: {
    id: 'photo-1529209076408-5a115ec9f1c6',
    alt: 'Young people seated around a table in Kathmandu, deep in discussion',
    by: 'tribesh kayastha', page: 'https://unsplash.com/photos/zgdhwK1UT3U', place: 'Kathmandu'
  },
  valley: {
    id: 'photo-1587186846095-f8c531b4683c',
    alt: 'Aerial view of the crowded Kathmandu valley with hills and mountain ranges behind',
    by: 'Sujitabh Chaudhary', page: 'https://unsplash.com/photos/t9b_1CWdDfw', place: 'Kathmandu'
  },
  durbar: {
    id: 'photo-1706188370039-e0cf9bd6ea16',
    alt: 'People gathered in Kathmandu Durbar Square among historic temples',
    by: 'Martijn Vonk', page: 'https://unsplash.com/photos/FTxTyNog7BY', place: 'Kathmandu Durbar Square'
  },
  patan: {
    id: 'photo-1585597800810-07a63ea8e983',
    alt: 'People walking through Patan Durbar Square in Lalitpur',
    by: 'Tobias Federle', page: 'https://unsplash.com/photos/wTM4j6_9DR4', place: 'Patan, Lalitpur'
  },
  himalaya: {
    id: 'photo-1634042405693-2d4170d138a6',
    alt: 'Himalayan mountain range seen in the distance from Lalitpur',
    by: 'Aaron Santelices', page: 'https://unsplash.com/photos/7GICujbHhb8', place: 'Lalitpur'
  },
  amaDablam: {
    id: 'photo-1454496522488-7a8e488e8606',
    alt: 'Snow-covered Ama Dablam under a blue sky in Sagarmatha National Park',
    by: 'Rohit Tandon', page: 'https://unsplash.com/photos/9wg5jCEPBsw', place: 'Sagarmatha National Park'
  },
  library: {
    id: 'photo-1524995997946-a1c2e315a42f',
    alt: 'Rows of books on wooden library shelves',
    by: 'Susan Q Yin', page: 'https://unsplash.com/photos/2JIvboGLeho', place: 'Stockholm'
  },
  workshop: {
    id: 'photo-1758873271321-4d6b3526ef42',
    alt: 'A small team at desks reviewing charts and documents together',
    by: 'Vitaly Gariev', page: 'https://unsplash.com/photos/i4BPnD5nrPc', place: ''
  }
}

export const src = (p, w = 1600) => u(p.id, w)
export const srcSet = (p) => [640, 1080, 1600, 2400].map((w) => `${u(p.id, w)} ${w}w`).join(', ')
