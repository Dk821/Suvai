// PLACEHOLDERS: add real names, roles and photos here.
// For a photo, put the file in image-sources/, run `npm run images`, and set image: 'file-name'.
const m = (id, en, ta, textEn, textTa) => ({
  id, image: '', name: { en: 'Name to be added', ta: 'பெயர் சேர்க்கப்படும்' },
  role: { en, ta }, text: { en: textEn, ta: textTa },
})

export const team = [
  m('founder', 'Founder / Proprietor', 'நிறுவனர் / உரிமையாளர்', 'Leads the business and meets families to plan each occasion.', 'நிறுவனத்தை வழிநடத்தி, ஒவ்வொரு விழாவையும் குடும்பத்தினருடன் திட்டமிடுபவர்.'),
  m('chef', 'Head Cook', 'தலைமைச் சமையலர்', 'Guides the kitchen, the recipes and the taste of every batch.', 'சமையலறை, சமையல் முறை மற்றும் சுவையைக் கவனிப்பவர்.'),
  m('manager', 'Event & Service Manager', 'நிகழ்ச்சி & சேவை மேலாளர்', 'Looks after serving staff, timing and arrangements at the venue.', 'பரிமாறும் குழு, நேரம் மற்றும் அரங்க ஏற்பாடுகளைக் கவனிப்பவர்.'),
]
