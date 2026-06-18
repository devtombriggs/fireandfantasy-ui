export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter'

export interface ForagingIngredient {
  id: number
  name: string
  slug: string
  season: Season
  locationType: string
  safetyNote: string
  gradient: string
  relatedRecipeCount: number
}

export interface SeasonGuide {
  season: Season
  description: string
  ingredients: string[]
  gradient: string
  accent: string
}

export const seasonGuides: SeasonGuide[] = [
  {
    season: 'Spring',
    description: 'The woodland floor awakens. Tender shoots and pungent alliums push through the leaf litter as the light returns.',
    ingredients: ['Wild Garlic', 'Nettles', 'Dandelion'],
    gradient: 'linear-gradient(135deg, #1a2e14 0%, #2a4a1e 100%)',
    accent: '#3F5E3A',
  },
  {
    season: 'Summer',
    description: 'Hedgerows burst with blossom and berry. Long evenings reward the patient forager with delicate, fragrant yields.',
    ingredients: ['Elderflower', 'Wild Strawberries', 'Meadowsweet'],
    gradient: 'linear-gradient(135deg, #2e2a10 0%, #4a4018 100%)',
    accent: '#D97706',
  },
  {
    season: 'Autumn',
    description: "Nature's larder at its fullest. Berries, nuts and fungi crowd the hedgerows before the first frost.",
    ingredients: ['Blackberries', 'Sloes', 'Sweet Chestnuts', 'Rosehips'],
    gradient: 'linear-gradient(135deg, #2e1a08 0%, #4a2c12 100%)',
    accent: '#EA580C',
  },
  {
    season: 'Winter',
    description: 'A sparse season for the sharp-eyed. Evergreen plants and cured preserves sustain the winter table.',
    ingredients: ['Pine Needles', 'Winter Herbs', 'Preserves'],
    gradient: 'linear-gradient(135deg, #101820 0%, #1a2a38 100%)',
    accent: '#3A5570',
  },
]

export const ingredients: ForagingIngredient[] = [
  {
    id: 1,
    name: 'Wild Garlic',
    slug: 'wild-garlic',
    season: 'Spring',
    locationType: 'Woodland',
    safetyNote: 'Only pick when confidently identified. Lily of the valley looks similar and is toxic.',
    gradient: 'linear-gradient(135deg, #1a3010 0%, #2a4a1e 100%)',
    relatedRecipeCount: 4,
  },
  {
    id: 2,
    name: 'Elderflower',
    slug: 'elderflower',
    season: 'Summer',
    locationType: 'Hedgerow',
    safetyNote: 'Do not confuse with dwarf elder or hemlock. Pick creamy white clusters only.',
    gradient: 'linear-gradient(135deg, #302a10 0%, #4a3e18 100%)',
    relatedRecipeCount: 6,
  },
  {
    id: 3,
    name: 'Blackberries',
    slug: 'blackberries',
    season: 'Autumn',
    locationType: 'Hedgerow',
    safetyNote: 'Widely safe. Avoid picking below waist height near roads or dog-walking paths.',
    gradient: 'linear-gradient(135deg, #180a28 0%, #2a1040 100%)',
    relatedRecipeCount: 5,
  },
  {
    id: 4,
    name: 'Nettles',
    slug: 'nettles',
    season: 'Spring',
    locationType: 'Woodland Edge',
    safetyNote: 'Wear gloves when picking. Cooking or drying completely removes the sting.',
    gradient: 'linear-gradient(135deg, #142010 0%, #223418 100%)',
    relatedRecipeCount: 3,
  },
  {
    id: 5,
    name: 'Sloes',
    slug: 'sloes',
    season: 'Autumn',
    locationType: 'Hedgerow',
    safetyNote: 'Very bitter raw. Safe but best used after a frost or for sloe gin.',
    gradient: 'linear-gradient(135deg, #14082a 0%, #221040 100%)',
    relatedRecipeCount: 2,
  },
  {
    id: 6,
    name: 'Sweet Chestnuts',
    slug: 'sweet-chestnuts',
    season: 'Autumn',
    locationType: 'Ancient Woodland',
    safetyNote: 'Not to be confused with horse chestnuts (conkers), which are inedible.',
    gradient: 'linear-gradient(135deg, #2a1808 0%, #402810 100%)',
    relatedRecipeCount: 5,
  },
  {
    id: 7,
    name: 'Rosehips',
    slug: 'rosehips',
    season: 'Autumn',
    locationType: 'Hedgerow',
    safetyNote: 'Remove seeds and fine hairs before use — they cause irritation if consumed.',
    gradient: 'linear-gradient(135deg, #2e0c0c 0%, #4a1414 100%)',
    relatedRecipeCount: 3,
  },
  {
    id: 8,
    name: 'Damsons',
    slug: 'damsons',
    season: 'Autumn',
    locationType: 'Hedgerow',
    safetyNote: 'Too sharp to eat raw. Excellent for jams, gin, and slow-cooked sauces.',
    gradient: 'linear-gradient(135deg, #1a0c2e 0%, #2c1848 100%)',
    relatedRecipeCount: 2,
  },
]

export const featuredForageRecipe = {
  title: 'Wild Garlic Chimichurri Steak',
  description: 'Foraged wild garlic blitzed into a vivid green chimichurri, draped over a campfire-seared ribeye. A recipe that tastes of the woodland and smells of spring.',
  ingredients: ['Wild Garlic', 'Flat-leaf Parsley', 'Olive Oil', 'Lemon', 'Ribeye Steak', 'Sea Salt'],
  cookTime: '25 min',
  gradient: 'linear-gradient(135deg, #1a2e10 0%, #2a1808 100%)',
}
