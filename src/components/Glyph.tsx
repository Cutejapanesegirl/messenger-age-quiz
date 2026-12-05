import type { ReactNode } from "react"
import type { IconName } from "../data/messengers.ts"

const PATHS: Record<IconName, ReactNode> = {
  bubble: <path fill="currentColor" d="M10 12h22a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8H22l-8 8v-8h-4a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8z" />,
  bubbles: (
    <>
      <path fill="currentColor" d="M6 12a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6h-6l-6 5v-5H12a6 6 0 0 1-6-6v-6z" />
      <path fill="currentColor" d="M22 24h8a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6h-1v4l-5-4h-2a6 6 0 0 1-6-6v-4a6 6 0 0 1 6-6z" opacity="0.85" />
    </>
  ),
  pager: (
    <>
      <path fill="currentColor" d="M22 6h4v6h-4z" />
      <rect x="8" y="12" width="32" height="24" rx="6" fill="currentColor" />
      <rect x="13" y="17" width="22" height="8" rx="2" fill="#fff6ea" />
      <circle cx="17" cy="30" r="1.6" fill="#fff6ea" />
      <circle cx="24" cy="30" r="1.6" fill="#fff6ea" />
      <circle cx="31" cy="30" r="1.6" fill="#fff6ea" />
    </>
  ),
  phone: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M16 5h16a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5zm2 7h12v16H18V12zm4 20h4a1.5 1.5 0 0 1 0 3h-4a1.5 1.5 0 0 1 0-3z"
    />
  ),
  letter: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M8 12h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4zm16 12L8.8 16h30.4L24 24z"
    />
  ),
  heart: <path fill="currentColor" d="M24 40s-14-8.8-14-18a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 9.2-14 18-14 18z" />,
  note: (
    <path
      fill="currentColor"
      d="M30 6v22.2a6.5 6.5 0 1 1-4-6V12l-12 3v13.2a6.5 6.5 0 1 1-4-6V14l20-6z"
    />
  ),
  game: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M8 16h32a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8v-6a8 8 0 0 1 8-8zM15 23h3v-3h4v3h3v4h-3v3h-4v-3h-3zm18.4-1.4a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0zm6 6a2.4 2.4 0 1 1-4.8 0 2.4 2.4 0 1 1 4.8 0z"
    />
  ),
  spark: (
    <path
      fill="currentColor"
      d="M24 4l3.2 12.2L40 20l-12.8 3.8L24 36l-3.2-12.2L8 20l12.8-3.8L24 4z"
    />
  ),
  camera: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M16 12h4l2-3h8l2 3h6a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V17a5 5 0 0 1 5-5h6zM32 25a6 6 0 1 1-12 0 6 6 0 1 1 12 0z"
    />
  ),
  users: (
    <>
      <circle cx="18" cy="16" r="6" fill="currentColor" />
      <circle cx="31" cy="17" r="5" fill="currentColor" />
      <path fill="currentColor" d="M6 38c1.2-7 6-11 12-11s10.8 4 12 11H6z" />
      <path fill="currentColor" d="M26 38c.6-5 3.4-8.2 7.2-9.2 3.2 1.2 5.6 4.2 6.8 9.2H26z" />
    </>
  ),
  lock: (
    <>
      <rect x="12" y="20" width="24" height="18" rx="4" fill="currentColor" />
      <path fill="none" stroke="currentColor" strokeWidth="4" d="M18 20v-4a6 6 0 0 1 12 0v4" />
      <circle cx="24" cy="29" r="2" fill="#fff6ea" />
    </>
  ),
  case: (
    <>
      <rect x="6" y="16" width="36" height="22" rx="4" fill="currentColor" />
      <path fill="currentColor" d="M18 16v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2h-4v-2h-4v2h-4z" />
      <rect x="6" y="24" width="36" height="4" fill="#fff6ea" opacity="0.9" />
    </>
  ),
  school: (
    <>
      <path fill="currentColor" d="M24 8l18 8-18 8L6 16l18-8z" />
      <path fill="currentColor" d="M14 22v6c0 4 4.4 8 10 8s10-4 10-8v-6l-10 4-10-4z" />
    </>
  ),
  shop: (
    <>
      <path fill="currentColor" d="M10 18h28l-2 20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4L10 18z" />
      <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M18 18v-2a6 6 0 0 1 12 0v2" />
    </>
  ),
  mic: (
    <>
      <rect x="18" y="6" width="12" height="20" rx="6" fill="currentColor" />
      <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" d="M12 22a12 12 0 0 0 24 0M24 34v6M16 40h16" />
    </>
  ),
  ghost: <path fill="currentColor" d="M14 20a10 10 0 0 1 20 0v16l-4-3-4 4-4-4-4 3V20zM20 22h2v4h-2zm8 0h2v4h-2z" />,
  bolt: <path fill="currentColor" d="M26 4L12 26h10l-2 18 16-24H24l2-16z" />,
  flower: (
    <>
      <circle cx="24" cy="14" r="6" fill="currentColor" />
      <circle cx="14" cy="22" r="6" fill="currentColor" />
      <circle cx="34" cy="22" r="6" fill="currentColor" />
      <circle cx="18" cy="32" r="6" fill="currentColor" />
      <circle cx="30" cy="32" r="6" fill="currentColor" />
      <circle cx="24" cy="24" r="4" fill="#fff6ea" />
    </>
  ),
  planet: (
    <>
      <circle cx="24" cy="24" r="10" fill="currentColor" />
      <path fill="none" stroke="currentColor" strokeWidth="3" d="M8 28c6-10 26-14 34-6" />
    </>
  ),
  book: (
    <path
      fill="currentColor"
      d="M8 10h14a6 6 0 0 1 6 6v22a6 6 0 0 0-6-4H8V10zm32 0H26a6 6 0 0 0-6 6v22a6 6 0 0 1 6-4h14V10z"
    />
  ),
  home: <path fill="currentColor" d="M8 22L24 8l16 14v16a3 3 0 0 1-3 3H28V30h-8v11H11a3 3 0 0 1-3-3V22z" />,
  dice: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M10 8h28a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6zM19.2 17a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0zm14 0a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0zm-7 7a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0zm-7 7a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0zm14 0a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 1 1 4.4 0z"
    />
  ),
  video: (
    <>
      <rect x="6" y="14" width="24" height="20" rx="4" fill="currentColor" />
      <path fill="currentColor" d="M30 20l12-6v20l-12-6V20z" />
    </>
  ),
}

export default function Glyph({ name }: { name: IconName }) {
  return (
    <svg className="glyph" viewBox="0 0 48 48" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}
