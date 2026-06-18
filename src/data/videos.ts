import { Flame, Leaf, Crown, Camera } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type VideoCategory = 'Fantasy Foods' | 'Fire Cooking' | 'Foraging' | 'Medieval Feasts' | 'Behind the Scenes'

export interface Video {
  id: number
  title: string
  slug: string
  category: VideoCategory
  runtime: string
  gradient: string
  relatedRecipeSlug: string | null
  description?: string
}

export interface VideoCategoryInfo {
  name: VideoCategory
  description: string
  videoCount: number
  Icon: LucideIcon
}

export const videoCategories: VideoCategoryInfo[] = [
  {
    name: 'Fantasy Foods',
    description: 'Recipes pulled directly from your favourite fictional worlds, cooked for real.',
    videoCount: 18,
    Icon: Crown,
  },
  {
    name: 'Fire Cooking',
    description: 'Open fire, cast iron and campfire cooking from blackstone to smoker.',
    videoCount: 14,
    Icon: Flame,
  },
  {
    name: 'Foraging',
    description: 'Woodland walks, seasonal harvests and recipes built around what we find.',
    videoCount: 9,
    Icon: Leaf,
  },
  {
    name: 'Medieval Feasts',
    description: 'Historical recipes and tavern classics recreated for the modern fire cook.',
    videoCount: 11,
    Icon: Crown,
  },
  {
    name: 'Behind the Scenes',
    description: 'How the recipes are researched, tested and filmed in the field.',
    videoCount: 6,
    Icon: Camera,
  },
]

export const featuredVideo: Video = {
  id: 1,
  title: 'Making Lembas Bread Over Fire',
  slug: 'making-lembas-bread-over-fire',
  category: 'Fantasy Foods',
  runtime: '12:34',
  gradient: 'linear-gradient(135deg, #2d2010 0%, #1a1208 100%)',
  relatedRecipeSlug: 'lembas-bread',
  description: 'A fantasy-inspired trail bread cooked with honey, herbs and firelight. We take the legendary elvish waybread and make it real — baked on a cast iron griddle over a woodland fire.',
}

export const videos: Video[] = [
  {
    id: 1,
    title: 'Making Lembas Bread Over Fire',
    slug: 'making-lembas-bread-over-fire',
    category: 'Fantasy Foods',
    runtime: '12:34',
    gradient: 'linear-gradient(135deg, #2d2010 0%, #1a1208 100%)',
    relatedRecipeSlug: 'lembas-bread',
  },
  {
    id: 2,
    title: 'Cooking RuneScape Lobster',
    slug: 'cooking-runescape-lobster',
    category: 'Fantasy Foods',
    runtime: '8:12',
    gradient: 'linear-gradient(135deg, #2e0c0c 0%, #1a0808 100%)',
    relatedRecipeSlug: 'runescape-lobster',
  },
  {
    id: 3,
    title: 'Skyrim Sweet Rolls on a Campfire',
    slug: 'skyrim-sweet-rolls',
    category: 'Fantasy Foods',
    runtime: '10:45',
    gradient: 'linear-gradient(135deg, #1a1f2e 0%, #0f1218 100%)',
    relatedRecipeSlug: 'skyrim-beef-stew',
  },
  {
    id: 4,
    title: 'Wild Garlic Foraging Walk',
    slug: 'wild-garlic-foraging-walk',
    category: 'Foraging',
    runtime: '15:20',
    gradient: 'linear-gradient(135deg, #142010 0%, #0c1808 100%)',
    relatedRecipeSlug: null,
  },
  {
    id: 5,
    title: 'Medieval Honey Cakes',
    slug: 'medieval-honey-cakes',
    category: 'Medieval Feasts',
    runtime: '9:30',
    gradient: 'linear-gradient(135deg, #2e1a08 0%, #1a1008 100%)',
    relatedRecipeSlug: 'honey-cakes',
  },
  {
    id: 6,
    title: 'Blackstone Fantasy Burgers',
    slug: 'blackstone-fantasy-burgers',
    category: 'Fire Cooking',
    runtime: '11:00',
    gradient: 'linear-gradient(135deg, #1a1a10 0%, #100f08 100%)',
    relatedRecipeSlug: null,
  },
  {
    id: 7,
    title: 'Elderflower Chicken Marinade',
    slug: 'elderflower-chicken-marinade',
    category: 'Foraging',
    runtime: '7:55',
    gradient: 'linear-gradient(135deg, #2a2410 0%, #181408 100%)',
    relatedRecipeSlug: null,
  },
  {
    id: 8,
    title: 'Campfire Stew — The Witcher Way',
    slug: 'campfire-stew-witcher',
    category: 'Fire Cooking',
    runtime: '18:40',
    gradient: 'linear-gradient(135deg, #1a1814 0%, #100e0a 100%)',
    relatedRecipeSlug: 'roasted-rabbit',
  },
]
