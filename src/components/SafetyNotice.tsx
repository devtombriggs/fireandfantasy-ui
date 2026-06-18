import { AlertTriangle } from 'lucide-react'

export default function SafetyNotice() {
  return (
    <div
      className="border-l-4 p-6 flex gap-4"
      style={{
        backgroundColor: '#DCC89F',
        borderLeftColor: '#7a2c1a',
        background: 'linear-gradient(135deg, #DCC89F 0%, #C8B186 100%)',
      }}
    >
      <AlertTriangle size={22} className="flex-shrink-0 mt-0.5" style={{ color: '#7a2c1a' }} />
      <div>
        <h3 className="font-heading text-base font-bold mb-2" style={{ color: '#7a2c1a' }}>
          Foraging Safety
        </h3>
        <p className="font-body text-sm italic leading-relaxed" style={{ color: '#3a1a0a' }}>
          Foraging can be dangerous if plants or fungi are misidentified. Never eat anything unless you are completely certain what it is. Avoid polluted areas, protected land and private land without permission. When in doubt, leave it out.
        </p>
      </div>
    </div>
  )
}
