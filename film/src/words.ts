import type { film, opening } from '../tools/words'

export const english = typeof document !== 'undefined' && document.documentElement.lang === 'en'
type Words = Record<keyof typeof film, string> & ReturnType<typeof opening> & { subtitle?: string }
export const words: Words = typeof document === 'undefined' ? {} : JSON.parse(document.getElementById('words')!.textContent!)
