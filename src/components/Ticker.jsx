import styled, { keyframes } from 'styled-components'
import { useLang } from '../LangContext'

const ticker = keyframes`
  from { transform: translateX(0); }
  to   { transform: translateX(-33.333%); }
`

const Wrap = styled.div`
  background: ${({ theme }) => theme.accent};
  overflow: hidden;
  padding: 14px 0;
`

const Inner = styled.div`
  display: flex;
  gap: 60px;
  width: max-content;
  animation: ${ticker} 20s linear infinite;
`

const Item = styled.span`
  font-family: ${({ theme }) => theme.fontDisplay};
  font-size: 18px;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.dark};
  white-space: nowrap;
`

const Separator = styled.span`
  font-size: 12px;
  color: rgba(10, 10, 10, 0.4);
  margin: 0 0px;
  display: flex;
  align-items: center;
`

export default function Ticker() {
  const { t } = useLang()
  const items = t.ticker.items

  const tripled = [...items, ...items, ...items]

  return (
    <Wrap>
      <Inner>
        {tripled.map((item, i) => (
          <Item key={i}>
            {item}
            <Separator> ✦ </Separator>
          </Item>
        ))}
      </Inner>
    </Wrap>
  )
}
