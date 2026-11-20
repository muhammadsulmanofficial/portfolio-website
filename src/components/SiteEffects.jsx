import { MousePointer2 } from 'lucide-react'

export default function SiteEffects({ cursor }) {
  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="noise" aria-hidden="true" />
      <div className="cursor-glow" style={{ transform: `translate3d(${cursor.x - 170}px, ${cursor.y - 170}px, 0)` }} />
      <div className="desktop-cursor" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}><MousePointer2 size={13} /></div>
    </>
  )
}
