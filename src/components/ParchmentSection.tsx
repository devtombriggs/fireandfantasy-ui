import type { ReactNode } from 'react'

interface ParchmentSectionProps {
  children: ReactNode
}

const topEdge =
  'M0,40 L0,40 C60,28 120,40 180,25 C240,10 300,35 360,22 C420,8 480,32 540,18 C600,4 660,30 720,16 C780,2 840,28 900,14 C960,0 1020,26 1080,13 C1140,0 1200,24 1260,12 C1320,0 1380,20 1440,10 L1440,40 Z'

const bottomEdge =
  'M0,0 L0,0 C60,12 120,0 180,15 C240,30 300,5 360,18 C420,32 480,8 540,22 C600,36 660,10 720,24 C780,38 840,12 900,26 C960,40 1020,14 1080,27 C1140,40 1200,16 1260,28 C1320,40 1380,20 1440,30 L1440,0 Z'

export default function ParchmentSection({ children }: ParchmentSectionProps) {
  return (
    <div className="bg-background">
      {/* Torn top edge */}
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: '40px', display: 'block' }}
      >
        <path d={topEdge} fill="#DCC89F" />
      </svg>

      {/* Parchment content */}
      <div
        style={{
          background: 'linear-gradient(160deg, #DCC89F 0%, #D4BC94 40%, #C8B186 100%)',
        }}
      >
        {children}
      </div>

      {/* Torn bottom edge */}
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="w-full block"
        style={{ height: '40px', display: 'block' }}
      >
        <path d={bottomEdge} fill="#DCC89F" />
      </svg>
    </div>
  )
}
