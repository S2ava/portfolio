import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useLang } from '../LangContext'

const Section = styled.section`
  padding: 100px 40px;
  border-top: 1px solid ${({ theme }) => theme.border};

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`

const Header = styled.div`

`

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.text};
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 60px;
  align-items: center;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 80px;
  }
`

const PriceBlock = styled.div`
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease, transform 0.6s ease;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
`

const PriceTag = styled.div`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(100px, 18vw, 190px);
  color: ${({ theme }) => theme.accent};
  line-height: 0.85;
  margin-bottom: 40px;
`

const PriceSub = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.textMuted};
  margin-top: 12px;
  font-style: italic;
  line-height: 1.6;
  max-width: 380px;
`

const StartButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.dark};
  font-size: 15px;
  font-weight: 500;
  padding: 16px 36px;
  border-radius: 100px;
  margin-top: 32px;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
`

const CheckList = styled.ul`
  display: flex;
  flex-direction: column;
  list-style: none;
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }
`

const CheckItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &:last-child {
    border-bottom: none;
  }
`

const CheckLabel = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.textMuted};
`

const CheckIcon = styled.div`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accentA15};
  border: 1px solid ${({ theme }) => theme.accentA3};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ theme }) => theme.accent};
`

export default function Pricing() {
  const { t } = useLang()
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const els = section.querySelectorAll('[data-animate]')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="pricing" ref={sectionRef}>
      <Header>
        <SectionTitle>{t.pricing.title}</SectionTitle>
      </Header>

      <Grid>
        <PriceBlock data-animate>
          <PriceTag>$399</PriceTag>
          <PriceSub>{t.pricing.subtitle}</PriceSub>
          <StartButton href="#contact">
            {t.pricing.cta}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 13L13 3M13 3H7M13 3V9" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </StartButton>
        </PriceBlock>

        <CheckList data-animate>
          {t.pricing.items.map((item, i) => (
            <CheckItem key={i}>
              <CheckLabel>{item}</CheckLabel>
              <CheckIcon>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </CheckIcon>
            </CheckItem>
          ))}
        </CheckList>
      </Grid>
    </Section>
  )
}
