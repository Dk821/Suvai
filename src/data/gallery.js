// `image` is a file name in src/assets/images. Replace with Suvai's own photos as they arrive.
const g = (image, category, en, ta) => ({ id: image + category, image, category, alt: { en, ta } })

export const foodFilters = ['meals', 'veg', 'nonveg', 'tiffin', 'sweets', 'festival']
export const foodGallery = [
  g('meals', 'meals', 'South Indian meal with many sides on a banana leaf', 'பலவகை பதார்த்தங்களுடன் வாழை இலைச் சாப்பாடு'),
  g('thali', 'veg', 'Vegetarian meal served in small bowls', 'கிண்ணங்களில் சைவச் சாப்பாடு'),
  g('biryani', 'nonveg', 'Biryani in a clay pot', 'மண் பானையில் பிரியாணி'),
  g('idli', 'tiffin', 'Idli with accompaniments', 'இட்லியும் துணை உணவுகளும்'),
  g('sweets', 'sweets', 'Trays of freshly cut sweets', 'தட்டுகளில் புதிய இனிப்புகள்'),
  g('sakkarai-pongal', 'festival', 'Sakkarai pongal on a green plate', 'சர்க்கரைப் பொங்கல்'),
  g('chicken-curry', 'nonveg', 'Chicken curry in a serving vessel', 'கோழிக் குழம்பு'),
  g('dosa', 'tiffin', 'Crisp dosa with chutney and sambar', 'சட்னி, சாம்பாருடன் தோசை'),
  g('leaf-feast', 'festival', 'Colourful festive dishes on a banana leaf', 'வாழை இலையில் பண்டிகை விருந்து'),
  g('rasam', 'veg', 'Rasam in a steel pot', 'பாத்திரத்தில் ரசம்'),
  g('mysore-pak', 'sweets', 'Pieces of Mysore pak', 'மைசூர் பாக் துண்டுகள்'),
  g('fish-fry', 'nonveg', 'Spiced fried fish', 'மசாலா மீன் வறுவல்'),
  g('pongal', 'tiffin', 'Ven pongal with cashew and curry leaves', 'வெண்பொங்கல்'),
  g('pongal-pot', 'festival', 'Pongal pot on a wood fire', 'விறகு அடுப்பில் பொங்கல் பானை'),
]

export const eventFilters = ['arrangements', 'leaf', 'buffet', 'reception', 'outdoor', 'presentation']
export const eventGallery = [
  g('stage', 'arrangements', 'Decorated wedding stage with flowers', 'மலர் அலங்காரத் திருமண மேடை'),
  g('leaf-serving', 'leaf', 'Banana-leaf meal being laid out', 'வாழை இலையில் பரிமாறப்பட்ட உணவு'),
  g('buffet', 'buffet', 'Buffet counters with guests serving themselves', 'பஃபே கவுண்டர்கள்'),
  g('stage-floral', 'reception', 'Floral reception backdrop with fairy lights', 'வரவேற்பு நிகழ்ச்சி அலங்காரம்'),
  g('outdoor', 'outdoor', 'Evening seating on an open lawn', 'திறந்தவெளி மாலை நிகழ்ச்சி'),
  g('party-spread', 'presentation', 'Table of plated snacks', 'மேசையில் பலவகைத் தின்பண்டங்கள்'),
  g('serving', 'leaf', 'Staff serving a meal on banana leaves', 'இலையில் உணவு பரிமாறுதல்'),
  g('buffet-line', 'buffet', 'Chafing dishes in a buffet line', 'பஃபே உணவு வரிசை'),
  g('tiffin', 'presentation', 'Tiffin platter with chutneys', 'டிபன் தட்டு'),
]
