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
  gap: 1px;
  background: ${({ theme }) => theme.border};

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }
`

const Cell = styled.div`
  background: ${({ theme }) => theme.bg};
  padding: 40px 32px;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.5s ease, transform 0.5s ease;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    padding: 32px 24px;
  }
`

const DayRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
`

const DayLabel = styled.span`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 26px;
  color: ${({ theme }) => theme.accent};
`

const TimeLabel = styled.span`
  font-size: 11px;
  color: rgba(245, 242, 237, 0.3);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-left: 2px;
`

const Divider = styled.div`
  width: 32px;
  height: 1px;
  background: ${({ theme }) => theme.accentA4};
  margin: 20px 0;
`

const StepTitle = styled.h3`
  font-size: 15px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  margin-bottom: 10px;
`

const StepDesc = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.textMuted};
  line-height: 1.7;
`

export default function Process() {
  const { t } = useLang()
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const cells = grid.querySelectorAll('[data-cell]')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.cell)
            setTimeout(() => {
              entry.target.classList.add('visible')
            }, index * 120)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    cells.forEach(cell => observer.observe(cell))
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="process">
      <Header>
        <SectionTitle>{t.process.title}</SectionTitle>
      </Header>

      <Grid ref={gridRef}>
        {t.process.steps.map((step, i) => (
          <Cell key={i} data-cell={i}>
            <DayRow>
              <DayLabel>{step.day}</DayLabel>
            </DayRow>
            <Divider />
            <StepTitle>{step.title}</StepTitle>
            <StepDesc>{step.desc}</StepDesc>
          </Cell>
        ))}
      </Grid>
    </Section>
  )
}
