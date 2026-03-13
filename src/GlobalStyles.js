import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html {
    scroll-behavior: smooth;
    background: ${({ theme }) => theme.bg};
  }

  body {
    background: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    font-family: ${({ theme }) => theme.fontBody};
    font-weight: 300;
    overflow-x: hidden;
    transition: background 0.3s, color 0.3s;
  }

  h1, h2, h3, h4, h5, h6, p, span, li {
    overflow-wrap: break-word;
    word-break: break-word;
  }

  /* Prevent iOS auto-zoom on input focus */
  input, textarea, select {
    font-size: 16px;
  }

  ::selection {
    background: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.dark};
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${({ theme }) => theme.scrollTrack}; }
  ::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.scrollThumb}; border-radius: 2px; }
  ::-webkit-scrollbar-thumb:hover { background: #c8f542; }

  a { text-decoration: none; color: inherit; }
`
