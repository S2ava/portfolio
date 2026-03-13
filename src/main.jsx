import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from 'styled-components'
import { buildTheme } from './theme'
import { GlobalStyles } from './GlobalStyles'
import { LangProvider, useLang } from './LangContext'
import App from './App'

function AppWithTheme() {
  const { lang, isDark } = useLang()
  return (
    <ThemeProvider theme={buildTheme(lang, isDark)}>
      <GlobalStyles />
      <App />
    </ThemeProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LangProvider>
      <AppWithTheme />
    </LangProvider>
  </React.StrictMode>
)
