import { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useLang } from '../LangContext'
import LogoMark from './LogoMark'

// ─── SOCIAL LINKS — EDIT HERE ─────────────────────────────────────────────────
const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/_s2ava?igsh=MXRuM2hyYWRzazVxbw%3D%3D&utm_source=qr',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@s2ava27?_r=1&_t=ZS-94eoOIyFABw',
    icon: (
      <svg width="16" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.18 8.18 0 0 0 4.84 1.56V6.84a4.85 4.85 0 0 1-1.07-.15z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/viacheslav-hrobovyi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me/s2ava_2',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8-1.7 8c-.12.57-.46.71-.93.44l-2.58-1.9-1.24 1.2c-.14.14-.26.26-.53.26l.19-2.66 4.88-4.41c.21-.19-.05-.29-.33-.1L7.38 14.26l-2.54-.77c-.55-.17-.56-.56.12-.83l9.38-3.62c.47-.17.87.11.7.76z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/34621438648',
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
]
// ──────────────────────────────────────────────────────────────────────────────

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 40px;
  background: transparent;
  backdrop-filter: blur(0px);
  -webkit-backdrop-filter: blur(0px);
  border-bottom: 1px solid transparent;
  transition: transform 0.35s ease, background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
  transform: translateY(${({ $hidden }) => ($hidden ? '-100%' : '0')});

  ${({ $scrolled, theme }) =>
    $scrolled &&
    `
    background: ${theme.navBg};
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid ${theme.navBorder};
  `}

  @media (max-width: 900px) {
    padding: 20px 24px;
  }
`

const LogoIcon = styled.span`
  color: ${({ theme }) => theme.accent};
  display: flex;
  align-items: center;
`

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 22px;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.text};
  cursor: pointer;

  span {
    color: ${({ theme }) => theme.accent};
  }
`

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 900px) {
    display: none;
  }
`

const NavLink = styled.a`
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.text};
  }
`

const SocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 900px) {
    display: none;
  }
`

const SocialLink = styled.a`
  color: ${({ theme }) => theme.textFaint};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s, transform 0.2s;

  &:hover {
    color: ${({ theme }) => theme.accent};
    transform: translateY(-2px);
  }
`

const NavRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    gap: 6px;
  }
`

const IconButton = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.textMuted};
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
  flex-shrink: 0;

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-color: ${({ theme }) => theme.accentA4};
  }
`

const LangToggle = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.textMuted};
  font-size: 12px;
  font-family: ${({ theme }) => theme.fontBody};
  letter-spacing: 0.08em;
  padding: 6px 12px;
  border-radius: 100px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-color: ${({ theme }) => theme.accentA4};
  }
`

const CTAButton = styled.a`
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.dark};
  font-size: 13px;
  font-weight: 500;
  padding: 10px 22px;
  border-radius: 100px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }

  @media (max-width: 900px) {
    display: none;
  }
`

const Hamburger = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: ${({ theme }) => theme.text};

  @media (max-width: 900px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`

const MobileOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.mobileMenu};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 40px;
  z-index: 200;
`

const CloseButton = styled.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.text};
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
`

const MobileNavLink = styled.a`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 48px;
  color: ${({ theme }) => theme.text};
  letter-spacing: 0.02em;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`

const MobileCTA = styled.a`
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.dark};
  font-size: 15px;
  font-weight: 500;
  padding: 14px 32px;
  border-radius: 100px;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`

const MobileSocialLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`

const MobileSocialLink = styled.a`
  color: ${({ theme }) => theme.textFaint};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.accent};
  }
`

const MobileControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const MobileLangToggle = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.textMuted};
  font-size: 14px;
  font-family: ${({ theme }) => theme.fontBody};
  letter-spacing: 0.08em;
  padding: 8px 20px;
  border-radius: 100px;
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.accent};
    border-color: ${({ theme }) => theme.accentA4};
  }
`

const sectionIds = ['work', 'process', 'pricing', 'contact']

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
      <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
      <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const { lang, t, toggle, isDark, toggleTheme } = useLang()

  useEffect(() => {
    function handleScroll() {
      const current = window.scrollY
      setScrolled(current > 40)
      if (current > lastY.current && current > 80) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastY.current = current
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Nav $scrolled={scrolled} $hidden={hidden}>
        <Logo href="#">
          <LogoIcon><LogoMark size={20} /></LogoIcon>
          VIACHESLAV<span>.</span>
        </Logo>

        <NavLinks>
          {t.navbar.links.map((link, i) => (
            <NavLink key={i} href={`#${sectionIds[i]}`}>
              {link}
            </NavLink>
          ))}
        </NavLinks>

        <SocialLinks>
          {SOCIALS.map(s => (
            <SocialLink key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              {s.icon}
            </SocialLink>
          ))}
        </SocialLinks>

        <NavRight>
          <IconButton onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <SunIcon /> : <MoonIcon />}
          </IconButton>
          <LangToggle onClick={toggle}>
            {lang === 'en' ? 'UA' : 'EN'}
          </LangToggle>
          <CTAButton href="#contact">{t.navbar.cta}</CTAButton>
          <Hamburger onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="3" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Hamburger>
        </NavRight>
      </Nav>

      {menuOpen && (
        <MobileOverlay>
          <CloseButton onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <line x1="4" y1="4" x2="20" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="20" y1="4" x2="4" y2="20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </CloseButton>

          {t.navbar.links.map((link, i) => (
            <MobileNavLink
              key={i}
              href={`#${sectionIds[i]}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </MobileNavLink>
          ))}

          <MobileCTA href="#contact" onClick={() => setMenuOpen(false)}>
            {t.navbar.cta}
          </MobileCTA>

          <MobileSocialLinks>
            {SOCIALS.map(s => (
              <MobileSocialLink
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                {s.icon}
              </MobileSocialLink>
            ))}
          </MobileSocialLinks>

          <MobileControls>
            <IconButton onClick={toggleTheme} aria-label="Toggle theme">
              {isDark ? <SunIcon /> : <MoonIcon />}
            </IconButton>
            <MobileLangToggle onClick={toggle}>
              {lang === 'en' ? 'UA' : 'EN'}
            </MobileLangToggle>
          </MobileControls>
        </MobileOverlay>
      )}
    </>
  )
}
