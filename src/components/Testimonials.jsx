import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useLang } from '../LangContext'

const testimonials = [
  {
    quote: "I needed a website before our busy season. Viacheslav delivered in under 48 hours — clean, fast, and our clients actually compliment it now.",
    name: "Marcus T.",
    niche: "Auto Detailing · El Segundo, CA",
    initial: "M",
  },
  {
    quote: "We had no online presence at all. Now we rank on Google and get quote requests through the site every week. Worth every dollar.",
    name: "David R.",
    niche: "Tree Services · Dallas, TX",
    initial: "D",
  },
  {
    quote: "Our old site looked like it was built in 2012. The new one feels premium — exactly what a real estate services company should have.",
    name: "Elena M.",
    niche: "Real Estate · Madrid, ES",
    initial: "E",
  },
  {
    quote: "I run an online school and needed something that converts visitors into sign-ups. Viacheslav nailed the layout and the free trial CTA actually works.",
    name: "Anna K.",
    niche: "Online Education · Remote",
    initial: "A",
  },
  {
    quote: "Straightforward process, no back and forth for weeks. Paid, got a preview the next morning, went live the day after. Exactly what I needed.",
    name: "Andrii L.",
    niche: "Web Agency · Kyiv, UA",
    initial: "J",
  },
  {
    quote: "As a B2B energy company we needed something professional without paying agency prices. Viacheslav delivered that — fast and without drama.",
    name: "Sergii S.",
    niche: "Energy Sector · Ukraine",
    initial: "O",
  },
]

const Section = styled.section`
  padding: 100px 40px;
  border-top: 1px solid ${({ theme }) => theme.border};

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`

const Header = styled.div`
  margin-bottom: 48px;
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
  gap: 16px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`

const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.55s ease, transform 0.55s ease, border-color 0.3s;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover {
    border-color: ${({ theme }) => theme.accentA2};
  }
`

const Quote = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.textMuted};
  line-height: 1.75;
  font-style: italic;
`

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const Avatar = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accentA15};
  border: 1px solid ${({ theme }) => theme.accentA25};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.accent};
  flex-shrink: 0;
`

const AuthorInfo = styled.div``

const Name = styled.p`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`

const Niche = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textFaint};
  margin-top: 2px;
`

export default function Testimonials() {
  const { t } = useLang()
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const cards = grid.querySelectorAll('[data-card]')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Array.from(cards).indexOf(entry.target)
            setTimeout(() => {
              entry.target.classList.add('visible')
            }, index * 100)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    cards.forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="testimonials">
      <Header>
        <SectionTitle>{t.testimonials.title}</SectionTitle>
      </Header>

      <Grid ref={gridRef}>
        {testimonials.map((item, i) => (
          <Card key={i} data-card>
            <Quote>"{item.quote}"</Quote>
            <Author>
              <Avatar>{item.initial}</Avatar>
              <AuthorInfo>
                <Name>{item.name}</Name>
                <Niche>{item.niche}</Niche>
              </AuthorInfo>
            </Author>
          </Card>
        ))}
      </Grid>
    </Section>
  )
}
