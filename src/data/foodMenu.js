// No prices on purpose: quotes are prepared per event.
const cat = (id, image, en, ta, textEn, textTa) => ({ id, image, title: { en, ta }, text: { en: textEn, ta: textTa } })

export const categories = [
  cat('meals', 'meals', 'Traditional South Indian Meals', 'பாரம்பரிய தென்னிந்திய சாப்பாடு', 'Full leaf meals with rice, sambar, rasam and sides.', 'சாதம், சாம்பார், ரசம், பொரியலுடன் முழு இலைச் சாப்பாடு.'),
  cat('wedding', 'leaf-feast', 'Wedding Food Menu', 'திருமண உணவு பட்டியல்', 'Festive courses for muhurtham and reception.', 'முகூர்த்தம் மற்றும் வரவேற்புக்கான விருந்து வகைகள்.'),
  cat('veg', 'thali', 'Vegetarian Dishes', 'சைவ உணவுகள்', 'Pure vegetarian favourites.', 'சுத்த சைவ உணவு வகைகள்.'),
  cat('nonveg', 'chicken-curry', 'Non-Vegetarian Dishes', 'அசைவ உணவுகள்', 'Biryani, curries and fry.', 'பிரியாணி, குழம்பு மற்றும் வறுவல் வகைகள்.'),
  cat('tiffin', 'tiffin', 'Breakfast & Tiffin', 'காலை உணவு & டிபன்', 'Idli, dosa, pongal, poori and more.', 'இட்லி, தோசை, பொங்கல், பூரி மற்றும் பல.'),
  cat('sweets', 'sweets', 'Snacks & Sweets', 'தின்பண்டங்கள் & இனிப்புகள்', 'Crisp savouries and ghee sweets.', 'மொறுமொறு காரங்கள் மற்றும் நெய் இனிப்புகள்.'),
  cat('festival', 'sakkarai-pongal', 'Special Festival Menus', 'சிறப்பு பண்டிகை விருந்து', 'Pongal, Deepavali and temple-style fare.', 'பொங்கல், தீபாவளி மற்றும் கோவில் பிரசாத வகைகள்.'),
  cat('custom', 'buffet', 'Custom Catering Packages', 'விருப்பத் தொகுப்புகள்', 'Choose your own dishes and ask for a quote.', 'உங்களுக்குப் பிடித்த உணவுகளைத் தேர்ந்து விலை விவரம் கேளுங்கள்.'),
]

const item = (id, en, ta, textEn, textTa, tags, veg = true) => ({
  id, image: id, name: { en, ta }, text: { en: textEn, ta: textTa }, veg,
  categories: [...tags, veg ? 'veg' : 'nonveg'],
})

export const foodItems = [
  item('idli', 'Idli', 'இட்லி', 'Soft steamed rice cakes with chutney and sambar.', 'சட்னி, சாம்பாருடன் மிருதுவான இட்லி.', ['tiffin', 'wedding']),
  item('dosa', 'Dosa', 'தோசை', 'Thin, golden and crisp from a hot griddle.', 'சூடான கல்லில் வார்த்த மொறுமொறு தோசை.', ['tiffin']),
  item('pongal', 'Pongal', 'பொங்கல்', 'Ghee pongal with pepper, cumin and cashew.', 'மிளகு, சீரகம், முந்திரியுடன் நெய் வெண்பொங்கல்.', ['tiffin', 'wedding', 'festival']),
  item('poori', 'Poori', 'பூரி', 'Puffed poori with potato masala.', 'உருளைக்கிழங்கு மசாலாவுடன் உப்பிய பூரி.', ['tiffin']),
  item('vada', 'Medu Vada', 'மெது வடை', 'Crisp outside, soft inside.', 'வெளியே மொறுமொறு, உள்ளே மிருது.', ['tiffin', 'wedding', 'sweets', 'festival']),
  item('sambar', 'Sambar', 'சாம்பார்', 'Dal and vegetables with freshly ground spices.', 'புதிதாக அரைத்த மசாலாவில் பருப்பு, காய்கறிகள்.', ['meals', 'wedding']),
  item('rasam', 'Rasam', 'ரசம்', 'Light tamarind-pepper broth.', 'புளி, மிளகு மணக்கும் ரசம்.', ['meals', 'wedding']),
  item('meals', 'Traditional Meals', 'முழுச் சாப்பாடு', 'The complete banana-leaf spread.', 'வாழை இலையில் முழு விருந்து.', ['meals', 'wedding', 'festival']),
  item('biryani', 'Biryani', 'பிரியாணி', 'Fragrant rice slow-cooked with meat and spices.', 'இறைச்சி, மசாலாவுடன் தம் செய்த மணமான சாதம்.', ['wedding'], false),
  item('chicken-curry', 'Chicken Curry', 'கோழிக் குழம்பு', 'Country-style gravy with curry leaves.', 'கறிவேப்பிலை மணக்கும் நாட்டுச் சுவைக் குழம்பு.', ['wedding'], false),
  item('fish-fry', 'Fish Fry', 'மீன் வறுவல்', 'Masala-coated and shallow fried.', 'மசாலா தடவி வறுத்த மீன்.', [], false),
  item('parotta', 'Parotta', 'பரோட்டா', 'Flaky layered flatbread.', 'அடுக்கடுக்கான மென்மையான பரோட்டா.', ['tiffin']),
  item('payasam', 'Payasam', 'பாயசம்', 'The sweet that completes a feast.', 'விருந்தை நிறைவு செய்யும் இனிப்பு.', ['meals', 'wedding', 'sweets', 'festival']),
  item('mysore-pak', 'Mysore Pak', 'மைசூர் பாக்', 'Rich gram-flour and ghee sweet.', 'நெய் மணக்கும் கடலை மாவு இனிப்பு.', ['sweets', 'wedding', 'festival']),
  item('sweets', 'Traditional Sweets', 'பாரம்பரிய இனிப்புகள்', 'Assorted sweets for guests and gifting.', 'விருந்தினர்களுக்கான பலவகை இனிப்புகள்.', ['sweets', 'festival']),
  item('murukku', 'Murukku', 'முறுக்கு', 'Spiral rice-flour crunch.', 'சுருள் சுருளாக மொறுமொறு முறுக்கு.', ['sweets', 'festival']),
  item('sakkarai-pongal', 'Sakkarai Pongal', 'சர்க்கரைப் பொங்கல்', 'Jaggery pongal for auspicious days.', 'சுப நாட்களுக்கான வெல்லப் பொங்கல்.', ['sweets', 'festival']),
]
