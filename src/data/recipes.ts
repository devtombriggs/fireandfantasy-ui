export type Difficulty = 'Easy' | 'Medium' | 'Hard'
export type Category = 'Main Courses' | 'Sides' | 'Breads' | 'Desserts' | 'Drinks' | 'Snacks'
export type World = 'Lord of the Rings' | 'RuneScape' | 'Skyrim' | 'The Witcher' | 'Star Wars' | 'World of Warcraft'

export interface Recipe {
  id: number
  title: string
  world: World
  category: Category
  cookTime: string
  cookTimeMinutes: number
  difficulty: Difficulty
  gradient: string
}

export const recipes: Recipe[] = [
  {
    id: 1,
    title: 'Lembas Bread',
    world: 'Lord of the Rings',
    category: 'Breads',
    cookTime: '45 min',
    cookTimeMinutes: 45,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #2d2416 0%, #3d3020 100%)',
  },
  {
    id: 2,
    title: 'RuneScape Lobster',
    world: 'RuneScape',
    category: 'Main Courses',
    cookTime: '25 min',
    cookTimeMinutes: 25,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #1a1f3a 0%, #0f1520 100%)',
  },
  {
    id: 3,
    title: 'Skyrim Beef Stew',
    world: 'Skyrim',
    category: 'Main Courses',
    cookTime: '1 hr 20 min',
    cookTimeMinutes: 80,
    difficulty: 'Medium',
    gradient: 'linear-gradient(135deg, #1a2030 0%, #252e40 100%)',
  },
  {
    id: 4,
    title: 'Honey Cakes',
    world: 'Lord of the Rings',
    category: 'Desserts',
    cookTime: '40 min',
    cookTimeMinutes: 40,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #2e1a08 0%, #3d2510 100%)',
  },
  {
    id: 5,
    title: 'Roasted Rabbit',
    world: 'The Witcher',
    category: 'Main Courses',
    cookTime: '1 hr 30 min',
    cookTimeMinutes: 90,
    difficulty: 'Medium',
    gradient: 'linear-gradient(135deg, #1a1a14 0%, #2a2418 100%)',
  },
  {
    id: 6,
    title: 'Blue Milk Pie',
    world: 'Star Wars',
    category: 'Desserts',
    cookTime: '2 hrs',
    cookTimeMinutes: 120,
    difficulty: 'Hard',
    gradient: 'linear-gradient(135deg, #070714 0%, #141428 100%)',
  },
  {
    id: 7,
    title: 'Potato & Leek Soup',
    world: 'RuneScape',
    category: 'Sides',
    cookTime: '45 min',
    cookTimeMinutes: 45,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #1a2a10 0%, #243814 100%)',
  },
  {
    id: 8,
    title: 'Butterbeer',
    world: 'Lord of the Rings',
    category: 'Drinks',
    cookTime: '20 min',
    cookTimeMinutes: 20,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #2e1808 0%, #3d2210 100%)',
  },
  {
    id: 9,
    title: 'Mushroom Pockets',
    world: 'Skyrim',
    category: 'Snacks',
    cookTime: '30 min',
    cookTimeMinutes: 30,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #1a1810 0%, #282418 100%)',
  },
  {
    id: 10,
    title: 'Dwarven Meat Skewers',
    world: 'Lord of the Rings',
    category: 'Main Courses',
    cookTime: '45 min',
    cookTimeMinutes: 45,
    difficulty: 'Medium',
    gradient: 'linear-gradient(135deg, #241408 0%, #301c10 100%)',
  },
  {
    id: 11,
    title: 'Grilled Salmon',
    world: 'The Witcher',
    category: 'Main Courses',
    cookTime: '25 min',
    cookTimeMinutes: 25,
    difficulty: 'Easy',
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #262018 100%)',
  },
  {
    id: 12,
    title: 'Red Velvet Cake',
    world: 'World of Warcraft',
    category: 'Desserts',
    cookTime: '2 hrs 30 min',
    cookTimeMinutes: 150,
    difficulty: 'Hard',
    gradient: 'linear-gradient(135deg, #1a0a14 0%, #2a1020 100%)',
  },
]
