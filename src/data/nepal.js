// Nepal's 7 provinces and some main cities in each, used in the checkout address form.
// The city box also lets customers type a city that is not in this list.
export const provinces = [
  { name: 'Koshi', cities: ['Biratnagar', 'Dharan', 'Itahari', 'Birtamod', 'Damak', 'Ilam'] },
  { name: 'Madhesh', cities: ['Janakpur', 'Birgunj', 'Kalaiya', 'Rajbiraj', 'Lahan', 'Malangwa'] },
  { name: 'Bagmati', cities: ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Bharatpur', 'Hetauda', 'Banepa'] },
  { name: 'Gandaki', cities: ['Pokhara', 'Gorkha', 'Damauli', 'Baglung', 'Waling'] },
  { name: 'Lumbini', cities: ['Butwal', 'Bhairahawa', 'Nepalgunj', 'Tansen', 'Ghorahi', 'Tulsipur'] },
  { name: 'Karnali', cities: ['Birendranagar', 'Jumla', 'Dailekh', 'Salyan'] },
  { name: 'Sudurpashchim', cities: ['Dhangadhi', 'Mahendranagar', 'Tikapur', 'Dadeldhura', 'Dipayal'] }
]

// Nepali mobile numbers: 10 digits starting with 96, 97 or 98
export const NEPAL_PHONE_REGEX = /^9[678]\d{8}$/
