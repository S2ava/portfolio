export default function LogoMark({ size = 22 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.75)}
      viewBox="0 0 24 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 1.5L12 16.5L22.5 1.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
