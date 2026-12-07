import { Leaf, Sprout, Users, ChefHat, ShieldCheck, SlidersHorizontal, Clock, HeartHandshake } from 'lucide-react'

const w = (icon, en, ta, textEn, textTa) => ({ icon, title: { en, ta }, text: { en: textEn, ta: textTa } })

export const whyUs = [
  w(Leaf, 'Authentic South Indian Taste', 'அசல் தென்னிந்தியச் சுவை', 'Recipes and spice blends rooted in Tamil home cooking.', 'தமிழ் வீட்டுச் சமையல் மரபில் வேரூன்றிய செய்முறைகள்.'),
  w(Sprout, 'Fresh & Quality Ingredients', 'புதிய தரமான பொருட்கள்', 'Vegetables and provisions chosen with care for each event.', 'ஒவ்வொரு விழாவுக்கும் கவனமாகத் தேர்ந்த பொருட்கள்.'),
  w(Users, 'Experienced Catering Team', 'அனுபவமிக்க குழு', 'Cooks and servers who understand family functions.', 'குடும்ப விழாக்களைப் புரிந்த சமையலர்கள், பரிமாறுபவர்கள்.'),
  w(ChefHat, 'Professional Food Preparation', 'தொழில்முறைச் சமையல்', 'Planned cooking so every course reaches the leaf warm.', 'ஒவ்வொரு உணவும் சூடாக இலைக்கு வரத் திட்டமிட்ட சமையல்.'),
  w(ShieldCheck, 'Hygienic Food Handling', 'சுகாதாரமான கையாளுதல்', 'Clean vessels, covered food and tidy serving.', 'சுத்தமான பாத்திரங்கள், மூடிய உணவு, நேர்த்தியான பரிமாற்றம்.'),
  w(SlidersHorizontal, 'Customized Catering Packages', 'விருப்பத் தொகுப்புகள்', 'Menus shaped around your guests, custom and budget.', 'விருந்தினர், வழக்கம், பட்ஜெட்டுக்கு ஏற்ற பட்டியல்.'),
  w(Clock, 'On-Time Service', 'நேரந்தவறாத சேவை', 'Food ready by the hour your ceremony needs it.', 'விழா நேரத்துக்கு உணவு தயார்.'),
  w(HeartHandshake, 'Customer Satisfaction', 'வாடிக்கையாளர் திருப்தி', 'We listen first and stay until the last guest has eaten.', 'முதலில் கேட்கிறோம்; கடைசி விருந்தினர் உண்ணும் வரை இருக்கிறோம்.'),
]
