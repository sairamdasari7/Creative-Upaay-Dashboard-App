export const loadState = (key, fallback) => {
  try {
    const serialized = localStorage.getItem(key)
    if (!serialized) return fallback
    return JSON.parse(serialized)
  } catch (e) {
    return fallback
  }
}

export const saveState = (key, state) => {
  try {
    const serialized = JSON.stringify(state)
    localStorage.setItem(key, serialized)
  } catch (e) {
    // ignore write errors
  }
}
