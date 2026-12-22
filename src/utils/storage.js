// Saves and loads data in the browser's localStorage, so products, cart, users
// and orders are still there after you refresh the page. (A real shop would use a server database.)

export function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null) return JSON.parse(saved)
  } catch (e) {
    console.warn('Could not read', key, e)
  }
  // Return a copy so we never change the original sample data by accident
  return JSON.parse(JSON.stringify(fallback))
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    console.warn('Could not save', key, e)
  }
}
