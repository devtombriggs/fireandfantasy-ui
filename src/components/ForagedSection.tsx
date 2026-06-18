import ForageCard from './ForageCard'

const forages = [
  {
    name: 'Wild Garlic',
    season: 'Spring',
    description: 'Found in damp woodland floors, wild garlic adds a subtle allium depth to any campfire dish.',
    uses: ['Pestos', 'Soups', 'Bread'],
    gradient: 'linear-gradient(135deg, #1a3a1a 0%, #2a4a2a 50%, #0f2a0f 100%)',
  },
  {
    name: 'Elderflower',
    season: 'Early Summer',
    description: 'Delicate and fragrant. Clusters of ivory blooms from the elder tree, perfect for cordials and batters.',
    uses: ['Cordials', 'Batters', 'Desserts'],
    gradient: 'linear-gradient(135deg, #3a3a1a 0%, #4a4a2a 50%, #2a2a0f 100%)',
  },
  {
    name: 'Blackberries',
    season: 'Autumn',
    description: 'Tumbling along hedgerows and forest edges. Sweet, tart, and deeply abundant in late summer.',
    uses: ['Jams', 'Sauces', 'Puddings'],
    gradient: 'linear-gradient(135deg, #1a0a2e 0%, #2a1a3a 50%, #100a20 100%)',
  },
  {
    name: 'Sweet Chestnuts',
    season: 'Autumn',
    description: 'Gathered from ancient chestnut groves. Best roasted over open coals in the embers of a dying fire.',
    uses: ['Roasting', 'Stuffing', 'Flour'],
    gradient: 'linear-gradient(135deg, #2e1a0a 0%, #3a2a14 50%, #1f100a 100%)',
  },
]

export default function ForagedSection() {
  return (
    <section
      id="foraging"
      className="py-24 px-6"
      style={{ background: 'linear-gradient(180deg, #C8B186 0%, #DCC89F 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-ui text-xs tracking-[0.4em] uppercase text-forest mb-3">
            From the Woodland
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-ink mb-4">
            Foraged This Month
          </h2>
          <div className="w-16 h-px bg-forest/40 mx-auto mb-4" />
          <p className="font-body italic text-ink/60 max-w-xl mx-auto">
            What's in season in the British countryside right now.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {forages.map((item) => (
            <ForageCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
