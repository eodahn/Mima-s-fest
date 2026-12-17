const VERSION = 1

const key = (k: string) =>
  `mimasfest:v${VERSION}:${k}`

export const storage = {
  get<T>(k: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key(k))
      return raw ? (JSON.parse(raw) as T) : fallback
    } catch {
      return fallback
    }
  },

  set<T>(k: string, v: T) {
    try {
      localStorage.setItem(key(k), JSON.stringify(v))
    } catch {
      console.warn('Storage unavailable')
    }
  },

  resetAll() {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('mimasfest:'))
      .forEach((k) => localStorage.removeItem(k))

    location.reload()
  },
}