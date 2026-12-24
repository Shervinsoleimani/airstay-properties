// Winter mode: on by itself from December 1 to March 19 (Montréal dates), off the rest of the year.
// ?winter=on or ?winter=off in the address overrides it for testing. Visitors can stop the snow with the button.
import { createContext, useContext } from 'react'

const montrealDate = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

export function isWinter() {
  const q = new URLSearchParams(window.location.search).get('winter')
  if (q === 'on') return true
  if (q === 'off') return false
  const md = montrealDate().slice(5)
  return md >= '12-01' || md <= '03-19'
}

// The holiday greeting shows from December 10 to January 6 only.
export function isHolidays() {
  const md = montrealDate().slice(5)
  return md >= '12-10' || md <= '01-06'
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const WinterContext = createContext(false)
export const useWinter = () => useContext(WinterContext)
