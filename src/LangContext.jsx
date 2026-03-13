import React, { createContext, useContext, useState } from 'react'
import { translations } from './translations'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState('en')
  const [isDark, setIsDark] = useState(true)

  function toggle() {
    setLang(prev => (prev === 'en' ? 'ua' : 'en'))
  }

  function toggleTheme() {
    setIsDark(prev => !prev)
  }

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggle, isDark, toggleTheme }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
