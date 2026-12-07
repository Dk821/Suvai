// Dishes on the interactive banana leaf. x/y are percentages of the leaf drawing.
// Placement and dishes vary between families; edit to match Suvai's serving style.
const d = (id, x, y, size, color, en, ta, noteEn, noteTa) => ({ id, x, y, size, color, name: { en, ta }, note: { en: noteEn, ta: noteTa } })

export const leafDishes = [
  d('salt', 13, 40, 4.5, '#f7f5ee', 'Salt', 'உப்பு', 'Served first, at the far left corner of the leaf.', 'இலையின் இடது மூலையில் முதலில் வைக்கப்படும்.'),
  d('pickle', 21, 31, 5.5, '#b3361f', 'Pickle', 'ஊறுகாய்', 'A sharp touch beside the salt.', 'உப்புக்கு அருகில் காரமான துணை.'),
  d('pachadi', 32, 26, 7.5, '#e9d9a0', 'Pachadi', 'பச்சடி', 'Cool curd or sweet-sour relish.', 'தயிர் அல்லது இனிப்புப் புளிப்புப் பச்சடி.'),
  d('poriyal', 44, 23, 8.5, '#d98b2b', 'Poriyal', 'பொரியல்', 'Dry-sautéed vegetables with coconut.', 'தேங்காய் சேர்த்த காய்கறிப் பொரியல்.'),
  d('kootu', 57, 23, 8.5, '#b9a548', 'Kootu', 'கூட்டு', 'Vegetables and dal, gently spiced.', 'காய்கறியும் பருப்பும் சேர்ந்த கூட்டு.'),
  d('aviyal', 70, 26, 8.5, '#e6dcc0', 'Aviyal', 'அவியல்', 'Mixed vegetables in coconut and curd.', 'தேங்காய், தயிரில் கலவைக் காய்கறி.'),
  d('vada', 82, 33, 7, '#a9661f', 'Vada', 'வடை', 'One crisp vada per leaf.', 'இலைக்கு ஒரு மொறுமொறு வடை.'),
  d('appalam', 19, 66, 12, '#eac985', 'Appalam', 'அப்பளம்', 'Crisp, at the lower left.', 'கீழ் இடதுபுறம் மொறுமொறு அப்பளம்.'),
  d('sweet', 32, 72, 7, '#e0a526', 'Sweet', 'இனிப்பு', 'A sweet to begin, as is auspicious.', 'சுபமாகத் தொடங்க ஓர் இனிப்பு.'),
  d('rice', 52, 68, 18, '#ffffff', 'Rice & sambar', 'சாதம் & சாம்பார்', 'The heart of the leaf. Rasam and curd follow in later courses.', 'இலையின் மையம். அடுத்தடுத்து ரசமும் தயிரும்.'),
  d('payasam', 76, 70, 9, '#efdcb0', 'Payasam', 'பாயசம்', 'The sweet finish of the feast.', 'விருந்தின் இனிய நிறைவு.'),
]
