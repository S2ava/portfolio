import styled from 'styled-components'
import { useLang } from '../LangContext'
import LogoMark from './LogoMark'

// ─── SOCIAL LINKS — EDIT HERE ─────────────────────────────────────────────────
const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/_s2ava?igsh=MXRuM2hyYWRzazVxbw%3D%3D&utm_source=qr',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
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
      <svg width="17" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.72a8.18 8.18 0 0 0 4.84 1.56V6.84a4.85 4.85 0 0 1-1.07-.15z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/viacheslav-hrobovyi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Telegram',
    href: 'https://t.me/s2ava_2',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8-1.7 8c-.12.57-.46.71-.93.44l-2.58-1.9-1.24 1.2c-.14.14-.26.26-.53.26l.19-2.66 4.88-4.41c.21-.19-.05-.29-.33-.1L7.38 14.26l-2.54-.77c-.55-.17-.56-.56.12-.83l9.38-3.62c.47-.17.87.11.7.76z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/34621438648',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
]
// ──────────────────────────────────────────────────────────────────────────────

const Foot = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 28px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 768px) {
    padding: 24px;
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`

const FootLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`

const FootLogoIcon = styled.span`
  color: ${({ theme }) => theme.accent};
  display: flex;
  align-items: center;
`

const FootLogo = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 18px;
  color: ${({ theme }) => theme.text};
  letter-spacing: 0.08em;
  cursor: pointer;

  span {
    color: ${({ theme }) => theme.accent};
  }
`

const FootSocials = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`

const FootSocialLink = styled.a`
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

const FootRight = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
`

const FootText = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.textSubtle};
`

export default function Footer() {
  const { t } = useLang()

  return (
    <Foot>
      <FootLeft>
        <FootLogo href="#">
          <FootLogoIcon><LogoMark size={18} /></FootLogoIcon>
          VIACHESLAV<span>.</span>
        </FootLogo>

        <FootSocials>
          {SOCIALS.map(s => (
            <FootSocialLink
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
            >
              {s.icon}
            </FootSocialLink>
          ))}
        </FootSocials>
      </FootLeft>

      <FootRight>
        <FootText>{t.footer.copyright}</FootText>
      </FootRight>
    </Foot>
  )
}
