import { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useLang } from '../LangContext'
import { projects } from '../data/projects'

const Section = styled.section`
  padding: 100px 40px;

  @media (max-width: 768px) {
    padding: 80px 24px;
  }
`

const Header = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  padding-bottom: 24px;
  margin-bottom: 50px;
`

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: clamp(40px, 6vw, 72px);
  letter-spacing: 0.02em;
  color: ${({ theme }) => theme.text};
`

const Count = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.textFaint};
  letter-spacing: 0.05em;
  text-transform: uppercase;
`

const FeaturedCard = styled.a`
  position: relative;
  width: 100%;
  height: clamp(320px, 45vw, 560px);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  margin-bottom: 2px;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
  display: block;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover img {
    transform: scale(1.04);
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(5, 1fr);
  }
`

const GridCard = styled.a`
  position: relative;
  height: clamp(180px, 20vw, 300px);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
  display: block;

  &.visible {
    opacity: 1;
    transform: translateY(0);
  }

  &:hover img {
    transform: scale(1.04);
  }
`

const CardImg = styled.img.attrs({ loading: 'lazy', decoding: 'async' })`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
`

const GradientOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.cardGradient};
  pointer-events: none;
`

const HoverOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: ${({ $hovered }) => ($hovered ? 1 : 0)};
  transition: opacity 0.3s;
  background: radial-gradient(
    circle at center,
    ${({ $color }) => $color}30 0%,
    transparent 70%
  );
`

const CardInfo = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24px;
`

const Niche = styled.p`
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 6px;
  color: ${({ $color }) => $color};
`

const CardName = styled.h3`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: ${({ $featured }) => ($featured ? '36px' : '22px')};
  color: white;
  letter-spacing: 0.02em;
  line-height: 1;
`

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
`

const Tag = styled.span`
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  border: 1px solid ${({ $color }) => $color}80;
  color: ${({ $color }) => $color};
`

const ArrowCircle = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({ $hovered }) => ($hovered ? 1 : 0)};
  transition: opacity 0.3s;
`

const ImgFallback = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $color }) => $color}20;
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 48px;
  color: ${({ $color }) => $color};
`

function ProjectCard({ project, featured }) {
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  return featured ? (
    <FeaturedCard
      data-card
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!imgError && (
        <CardImg
          src={project.image}
          alt={project.name}
          onError={() => setImgError(true)}
        />
      )}
      {imgError && (
        <ImgFallback $color={project.accentColor}>
          {project.name[0]}
        </ImgFallback>
      )}
      <GradientOverlay />
      <HoverOverlay $hovered={hovered} $color={project.accentColor} />
      <CardInfo>
        <Niche $color={project.accentColor}>{project.niche}</Niche>
        <CardName $featured>{project.name}</CardName>
        <TagRow>
          {project.tags.map((tag, i) => (
            <Tag key={i} $color={project.accentColor}>
              {tag}
            </Tag>
          ))}
        </TagRow>
      </CardInfo>
      <ArrowCircle $color={project.accentColor} $hovered={hovered}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 11L11 3M11 3H5M11 3V9" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </ArrowCircle>
    </FeaturedCard>
  ) : (
    <GridCard
      data-card
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!imgError && (
        <CardImg
          src={project.image}
          alt={project.name}
          onError={() => setImgError(true)}
        />
      )}
      {imgError && (
        <ImgFallback $color={project.accentColor}>
          {project.name[0]}
        </ImgFallback>
      )}
      <GradientOverlay />
      <HoverOverlay $hovered={hovered} $color={project.accentColor} />
      <CardInfo>
        <Niche $color={project.accentColor}>{project.niche}</Niche>
        <CardName>{project.name}</CardName>
        <TagRow>
          {project.tags.map((tag, i) => (
            <Tag key={i} $color={project.accentColor}>
              {tag}
            </Tag>
          ))}
        </TagRow>
      </CardInfo>
      <ArrowCircle $color={project.accentColor} $hovered={hovered}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 11L11 3M11 3H5M11 3V9" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </ArrowCircle>
    </GridCard>
  )
}

const featuredProject = projects.find(p => p.featured)
const gridProjects = projects.filter(p => !p.featured)

export default function Work() {
  const { t } = useLang()
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('[data-card]')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Array.from(cards).indexOf(entry.target)
            setTimeout(() => {
              entry.target.classList.add('visible')
            }, index * 80)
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
    <Section id="work" ref={sectionRef}>
      <Header>
        <SectionTitle>{t.work.title}</SectionTitle>
        <Count>{t.work.count}</Count>
      </Header>

      {featuredProject && (
        <ProjectCard project={featuredProject} featured />
      )}

      <Grid>
        {gridProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Grid>
    </Section>
  )
}
