import { useEffect } from 'react'
import styled from 'styled-components'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useLang } from '../LangContext'

// ─── PARTICLES CONFIG ─────────────────────────────────────────────────────────
// Each particle: position, size, opacity, animation duration/delay, movement x/y
// Stars: mostly 1–2px bright dots. A few 3px. Slow but clearly visible drift.
const PARTICLES = [
  // ── bright tiny stars ─────────────────────────────────────
  { x:  '4%', y:  '8%', s: 1, o: 0.70, dur:  8, del: 0.0, ax:  22, ay:  38 },
  { x: '11%', y: '23%', s: 2, o: 0.55, dur:  7, del: 1.4, ax: -30, ay:  42 },
  { x: '18%', y: '51%', s: 1, o: 0.60, dur:  9, del: 3.2, ax:  26, ay: -44 },
  { x: '24%', y: '76%', s: 2, o: 0.50, dur:  8, del: 0.6, ax: -20, ay: -36 },
  { x: '29%', y: '14%', s: 1, o: 0.65, dur: 10, del: 2.0, ax:  34, ay:  30 },
  { x: '35%', y: '40%', s: 2, o: 0.45, dur:  7, del: 4.5, ax: -28, ay:  40 },
  { x: '40%', y: '88%', s: 1, o: 0.55, dur:  9, del: 1.1, ax:  18, ay: -38 },
  { x: '46%', y: '31%', s: 2, o: 0.50, dur:  8, del: 3.7, ax:  32, ay: -32 },
  { x: '52%', y: '62%', s: 1, o: 0.60, dur:  7, del: 0.3, ax: -24, ay:  44 },
  { x: '57%', y:  '7%', s: 2, o: 0.55, dur: 10, del: 2.6, ax: -36, ay:  28 },
  { x: '63%', y: '45%', s: 1, o: 0.50, dur:  8, del: 1.8, ax:  20, ay: -40 },
  { x: '69%', y: '79%', s: 2, o: 0.45, dur:  9, del: 4.0, ax:  30, ay: -30 },
  { x: '74%', y: '19%', s: 1, o: 0.65, dur:  7, del: 0.9, ax: -26, ay:  36 },
  { x: '80%', y: '55%', s: 2, o: 0.50, dur: 10, del: 2.3, ax: -34, ay:  42 },
  { x: '86%', y: '33%', s: 1, o: 0.60, dur:  8, del: 3.5, ax:  28, ay: -38 },
  { x: '92%', y: '70%', s: 2, o: 0.45, dur:  9, del: 1.6, ax: -22, ay: -44 },
  { x: '97%', y: '12%', s: 1, o: 0.55, dur:  7, del: 5.2, ax: -30, ay:  32 },
  { x:  '8%', y: '92%', s: 2, o: 0.40, dur: 10, del: 0.5, ax:  24, ay: -28 },
  { x: '48%', y: '93%', s: 1, o: 0.45, dur:  8, del: 2.9, ax: -18, ay: -34 },
  { x: '78%', y: '90%', s: 2, o: 0.40, dur:  9, del: 4.2, ax:  20, ay: -40 },
  // ── medium accent stars ────────────────────────────────────
  { x: '15%', y:  '4%', s: 3, o: 0.30, dur: 11, del: 1.7, ax:  38, ay:  30 },
  { x: '33%', y: '59%', s: 3, o: 0.25, dur: 12, del: 3.0, ax: -32, ay: -36 },
  { x: '55%', y: '83%', s: 3, o: 0.28, dur: 10, del: 0.8, ax:  28, ay: -42 },
  { x: '71%', y: '36%', s: 3, o: 0.22, dur: 13, del: 2.1, ax: -40, ay:  26 },
  { x: '88%', y: '85%', s: 3, o: 0.25, dur: 11, del: 4.8, ax: -26, ay: -30 },
  // ── large dim depth layer ──────────────────────────────────
  { x: '20%', y: '30%', s: 5, o: 0.07, dur: 16, del: 1.2, ax:  18, ay:  20 },
  { x: '60%', y: '20%', s: 4, o: 0.08, dur: 14, del: 2.8, ax: -20, ay:  16 },
  { x: '42%', y: '68%', s: 5, o: 0.06, dur: 15, del: 0.4, ax:  14, ay: -18 },
  { x: '83%', y: '52%', s: 4, o: 0.07, dur: 17, del: 3.6, ax: -16, ay:  22 },
]

// ─── STYLED COMPONENTS ────────────────────────────────────────────────────────
const Section = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 40px 80px;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    justify-content: flex-start;
    padding: 110px 24px 60px;
    min-height: 100svh;
  }
`

const GlowBg = styled(motion.div)`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse 75% 60% at 50% 45%,
    ${({ theme }) => theme.accentA1} 0%,
    transparent 70%
  );
`

const Particle = styled(motion.div)`
  position: absolute;
  left: ${({ $x }) => $x};
  top: ${({ $y }) => $y};
  width: ${({ $s }) => $s}px;
  height: ${({ $s }) => $s}px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accent};
  opacity: ${({ $o }) => $o};
  pointer-events: none;
`

const Badge = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.accentA1};
  border: 1px solid ${({ theme }) => theme.accentA25};
  color: ${({ theme }) => theme.accent};
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 6px 16px;
  border-radius: 100px;
  width: fit-content;
  margin-bottom: 28px;
`

const PulseDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.accent};
  flex-shrink: 0;
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.8); }
  }
`

const Headline = styled.h1`
  font-family: ${({ theme }) => theme.fontDisplay};
  line-height: ${({ theme }) => theme.headlineLineHeight || '0.92'};
  letter-spacing: 0.01em;
`

const Line1 = styled(motion.span)`
  font-size: clamp(72px, 11vw, 155px);
  color: ${({ theme }) => theme.text};
  display: block;
`

const Line2 = styled(motion.span)`
  font-size: clamp(72px, 11vw, 155px);
  color: transparent;
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.headlineStroke};
  display: block;
`

const Line3 = styled(motion.span)`
  font-size: clamp(72px, 11vw, 155px);
  color: ${({ theme }) => theme.accent};
  display: block;
`

const SubRow = styled.div`
  margin-top: 36px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 40px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
  }
`

const SubLeft = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: flex-start;
`

const Desc = styled.p`
  font-size: 16px;
  line-height: 1.7;
  color: ${({ theme }) => theme.textMuted};
  max-width: 420px;
`

const HeroCTA = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.dark};
  font-size: 14px;
  font-weight: 500;
  padding: 14px 28px;
  border-radius: 100px;
  white-space: nowrap;
  transition: opacity 0.2s, transform 0.2s, box-shadow 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(200, 245, 66, 0.22);
  }
`

const Stats = styled(motion.div)`
  display: flex;
  gap: 40px;

  @media (max-width: 480px) {
    gap: 24px;
  }
`

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  cursor: default;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-3px);
  }

  @media (max-width: 768px) {
    align-items: flex-start;
  }
`

const StatNum = styled.div`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 42px;
  color: ${({ theme }) => theme.accent};
  line-height: 1;
`

const StatLabel = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.textFaint};
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-top: 2px;
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
  }
`

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    display: none;
  }
`

const ScrollLine = styled.div`
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, transparent, ${({ theme }) => theme.accent});
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    top: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: ${({ theme }) => theme.accent};
    animation: scrollDot 2s ease-in-out infinite;
  }

  @keyframes scrollDot {
    0%   { top: -6px; opacity: 1; }
    100% { top: 40px; opacity: 0; }
  }
`

// ─── ANIMATION PRESET ─────────────────────────────────────────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function Hero() {
  const { t } = useLang()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const winW = typeof window !== 'undefined' ? window.innerWidth  : 1920
  const winH = typeof window !== 'undefined' ? window.innerHeight : 1080

  // Glow tracks cursor
  const glowX = useTransform(mouseX, [0, winW], [-40, 40])
  const glowY = useTransform(mouseY, [0, winH], [-40, 40])

  // Per-line parallax — each layer moves at a different rate, creating depth
  const h1x = useTransform(mouseX, [0, winW], [-4,  4])
  const h1y = useTransform(mouseY, [0, winH], [-2,  2])
  const h2x = useTransform(mouseX, [0, winW], [-7,  7])
  const h2y = useTransform(mouseY, [0, winH], [-4,  4])
  const h3x = useTransform(mouseX, [0, winW], [-11, 11])
  const h3y = useTransform(mouseY, [0, winH], [-6,  6])

  useEffect(() => {
    function onMove(e) {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  return (
    <Section>
      <GlowBg style={{ x: glowX, y: glowY }} />

      {/* Flying accent particles */}
      {PARTICLES.map((p, i) => (
        <Particle
          key={i}
          $x={p.x} $y={p.y} $s={p.s} $o={p.o}
          animate={{ y: [0, p.ay, 0], x: [0, p.ax, 0] }}
          transition={{
            duration: p.dur,
            delay: p.del,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Badge */}
      <Badge
        initial={fadeUp.initial}
        animate={fadeUp.animate}
        transition={{ duration: 0.6, delay: 0 }}
      >
        <PulseDot />
        {t.hero.badge}
      </Badge>

      {/* Headline — each line has its own parallax layer */}
      <Headline>
        <Line1
          style={{ x: h1x, y: h1y }}
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {t.hero.line1}
        </Line1>
        <Line2
          style={{ x: h2x, y: h2y }}
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t.hero.line2}
        </Line2>
        <Line3
          style={{ x: h3x, y: h3y }}
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {t.hero.line3}
        </Line3>
      </Headline>

      <SubRow>
        {/* Left: description + CTA */}
        <SubLeft
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Desc>{t.hero.desc}</Desc>
          <HeroCTA href="#contact">
            {t.hero.cta}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </HeroCTA>
        </SubLeft>

        {/* Right: stats */}
        <Stats
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {t.hero.stats.map((stat, i) => (
            <Stat key={i}>
              <StatNum>{stat.num}</StatNum>
              <StatLabel>{stat.label}</StatLabel>
            </Stat>
          ))}
        </Stats>
      </SubRow>

      <ScrollIndicator>
        <ScrollLine />
      </ScrollIndicator>
    </Section>
  )
}
