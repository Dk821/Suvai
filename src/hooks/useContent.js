// Single access point for editable content. A future admin dashboard / API can
// be wired in here (fetch + loading state) without touching the page components.
import { services } from '../data/services'
import { categories, foodItems } from '../data/foodMenu'
import { foodGallery, eventGallery } from '../data/gallery'
import { testimonials } from '../data/testimonials'
import { team } from '../data/team'
import { stats } from '../data/stats'

const content = { services, categories, foodItems, foodGallery, eventGallery, testimonials, team, stats }
export const useContent = (key) => content[key]
