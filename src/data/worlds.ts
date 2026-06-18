import { Crown, Swords, Mountain, Skull, Zap, Gem } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface World {
  id: string
  name: string
  description: string
  recipeCount: number
  gradient: string
  accent: string
  Icon: LucideIcon
}

export const worlds: World[] = [
  {
    id: 'lotr',
    name: 'Lord of the Rings',
    description: 'Hobbit feasts, Elven bread, tavern meals and fireside cooking from Middle-earth.',
    recipeCount: 14,
    gradient: 'linear-gradient(160deg, #1a2e1a 0%, #3d2b1f 50%, #1f1a0f 100%)',
    accent: '#D97706',
    Icon: Crown,
  },
  {
    id: 'runescape',
    name: 'RuneScape',
    description: 'Cook your way from shrimp to sharks with recipes inspired by Gielinor.',
    recipeCount: 11,
    gradient: 'linear-gradient(160deg, #0f1f2e 0%, #1a3a5c 50%, #0a1520 100%)',
    accent: '#D97706',
    Icon: Swords,
  },
  {
    id: 'skyrim',
    name: 'Skyrim',
    description: 'Nordic stews, sweet rolls, mead and rugged wilderness cooking.',
    recipeCount: 18,
    gradient: 'linear-gradient(160deg, #1a1f2e 0%, #2e3a4a 50%, #0f1520 100%)',
    accent: '#C8B186',
    Icon: Mountain,
  },
  {
    id: 'witcher',
    name: 'The Witcher',
    description: 'Monster hunter meals, tavern food and medieval-inspired recipes.',
    recipeCount: 9,
    gradient: 'linear-gradient(160deg, #1a1a1a 0%, #2d2416 50%, #0f0e0a 100%)',
    accent: '#C8B186',
    Icon: Skull,
  },
  {
    id: 'starwars',
    name: 'Star Wars',
    description: 'Foods from across the galaxy, from Blue Milk to outer-rim feasts.',
    recipeCount: 7,
    gradient: 'linear-gradient(160deg, #070714 0%, #1a1428 50%, #050510 100%)',
    accent: '#D97706',
    Icon: Zap,
  },
  {
    id: 'wow',
    name: 'World of Warcraft',
    description: 'Recipes from Azeroth, tavern classics and faction favourites.',
    recipeCount: 22,
    gradient: 'linear-gradient(160deg, #1a0f2e 0%, #2e1a4a 50%, #100a1f 100%)',
    accent: '#EA580C',
    Icon: Gem,
  },
]

export const featuredWorld = worlds[0]
