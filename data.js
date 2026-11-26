/* Noore — shared product data (women & girls only) */

const NOORE_PRODUCTS = [
  {
    id: 'meher-lace-kameez', img: 'images/p1.webp', name: 'Meher Lace Kameez',
    fabric: 'Lawn · 3-Piece', price: 8450, old: 9900, tag: 'New', cats: ['lawn'],
    desc: 'A cream lawn kameez finished with fine chikankari-style lace work, paired with wide-leg trousers. Light enough for daytime, considered enough for evening.',
    shirt: 'Embroidered lawn, lace sleeves', dupatta: 'Printed chiffon, 2.5m', trouser: 'Lace-trimmed cambric'
  },
  {
    id: 'gulrukh-pink-set', img: 'images/p2.webp', name: 'Gulrukh Pink Set',
    fabric: 'Cotton Silk · 3-Piece', price: 11200, old: 0, tag: '', cats: ['formals'],
    desc: 'A dusty pink embroidered shirt with a lightly printed trouser and matching dupatta — equally at home at a mehndi or a dinner invitation.',
    shirt: 'Embroidered cotton silk', dupatta: 'Embroidered net, 2.5m', trouser: 'Printed raw silk'
  },
  {
    id: 'saba-floral-lawn', img: 'images/p3.webp', name: 'Saba Floral Lawn',
    fabric: 'Lawn · 3-Piece', price: 6990, old: 8200, tag: 'Sale', cats: ['lawn'],
    desc: 'A blue floral print on a cream base with elaborate lace detailing and a matching dupatta. The easiest thing in the wardrobe to reach for on a weekday.',
    shirt: 'Digital printed lawn', dupatta: 'Printed lawn, 2.5m', trouser: 'Dyed cambric'
  },
  {
    id: 'neelam-navy-suit', img: 'images/p4.webp', name: 'Neelam Navy Suit',
    fabric: 'Lawn · 3-Piece', price: 7650, old: 0, tag: '', cats: ['lawn'],
    desc: 'A deep navy floral three-piece that carries you from the office straight through to an iftar dinner without a change.',
    shirt: 'Printed lawn with embroidery', dupatta: 'Printed lawn, 2.5m', trouser: 'Wide-leg cambric'
  },
  {
    id: 'jahanara-purple-kurti', img: 'images/p5.webp', name: 'Jahanara Purple Kurti',
    fabric: 'Lawn · 2-Piece', price: 5450, old: 0, tag: 'New', cats: ['lawn', 'dupatte'],
    desc: 'A purple floral embroidered kurti with a matching trouser and printed dupatta — light, colourful and entirely its own thing.',
    shirt: 'Embroidered lawn kurti', dupatta: 'Printed chiffon, 2.5m', trouser: 'Dyed cambric'
  },
  {
    id: 'aab-e-noor-white', img: 'images/p6.webp', name: 'Aab-e-Noor White',
    fabric: 'Lawn · 3-Piece', price: 7250, old: 0, tag: '', cats: ['lawn', 'dupatte'],
    desc: 'A white floral tunic edged in lace with a blue printed dupatta — as right for Friday prayers as it is for a dinner.',
    shirt: 'Printed lawn with lace', dupatta: 'Printed lawn, 2.5m', trouser: 'Dyed cambric'
  },
  {
    id: 'zohra-blue-kurta', img: 'images/p7.webp', name: 'Zohra Blue Kurta Set',
    fabric: 'Lawn · 3-Piece', price: 6890, old: 7900, tag: 'Sale', cats: ['lawn'],
    desc: 'A blue and yellow floral kurta set with a matching dupatta — the happiest combination in a summer wardrobe.',
    shirt: 'Printed lawn kurta', dupatta: 'Printed lawn, 2.5m', trouser: 'Straight cambric'
  },
  {
    id: 'nazm-beige-embroidered', img: 'images/p8.webp', name: 'Nazm Beige Embroidered',
    fabric: 'Cotton Silk · 3-Piece', price: 10400, old: 0, tag: '', cats: ['formals'],
    desc: 'A beige and navy embroidered straight-cut suit — quiet, precise and completely elegant. Works for the desk and for the dinner after it.',
    shirt: 'Embroidered cotton silk', dupatta: 'Embroidered organza, 2.5m', trouser: 'Silk straight cut'
  },
  {
    id: 'sehr-white-silk', img: 'images/p9.webp', name: 'Sehr White Silk',
    fabric: 'Silk · 3-Piece', price: 12800, old: 0, tag: 'New', cats: ['formals'],
    desc: 'A white raw-silk kurta with a sheer floral dupatta — the piece you keep for Eid morning.',
    shirt: 'Raw silk with embroidery', dupatta: 'Sheer embroidered organza', trouser: 'Silk straight'
  },
  {
    id: 'rang-ombre-kurti', img: 'images/p10.webp', name: 'Rang Ombre Kurti',
    fabric: 'Lawn · 2-Piece', price: 5950, old: 0, tag: '', cats: ['lawn', 'dupatte'],
    desc: 'An ombre kurti fading from purple to white with a laser-cut lace hem and a floral dupatta — a little modern, a little traditional.',
    shirt: 'Ombre lawn with lace hem', dupatta: 'Floral printed chiffon', trouser: 'Dyed cambric'
  },
  {
    id: 'noor-beige-anarkali', img: 'images/p11.webp', name: 'Noor Beige Anarkali',
    fabric: 'Formal · 3-Piece', price: 18900, old: 0, tag: 'Formal', cats: ['formals'],
    desc: 'A beige embellished anarkali with a sheer embroidered dupatta — for a mehndi, a walima, or any evening that deserves it.',
    shirt: 'Embellished anarkali', dupatta: 'Sheer embroidered net', trouser: 'Churidar'
  },
  {
    id: 'shab-e-mehtab-peshwaz', img: 'images/p12.webp', name: 'Shab-e-Mehtab Peshwaz',
    fabric: 'Bridal · 3-Piece', price: 64500, old: 0, tag: 'Bridal', cats: ['bridal'],
    desc: 'A champagne peshwaz with floral hand embroidery and a matching dupatta — made for one bride, worn once, remembered always.',
    shirt: 'Hand-embellished peshwaz', dupatta: 'Embroidered net, 3m', trouser: 'Embellished sharara'
  }
];

/* Pakistan-only delivery locations — no out-of-country option */
const NOORE_CITIES = [
  { name: 'Karachi', prov: 'Sindh' },
  { name: 'Lahore', prov: 'Punjab' },
  { name: 'Islamabad', prov: 'Federal' },
  { name: 'Rawalpindi', prov: 'Punjab' },
  { name: 'Faisalabad', prov: 'Punjab' },
  { name: 'Multan', prov: 'Punjab' },
  { name: 'Peshawar', prov: 'Khyber Pakhtunkhwa' },
  { name: 'Quetta', prov: 'Balochistan' },
  { name: 'Hyderabad', prov: 'Sindh' },
  { name: 'Sialkot', prov: 'Punjab' },
  { name: 'Gujranwala', prov: 'Punjab' },
  { name: 'Bahawalpur', prov: 'Punjab' },
  { name: 'Sargodha', prov: 'Punjab' },
  { name: 'Sukkur', prov: 'Sindh' },
  { name: 'Abbottabad', prov: 'Khyber Pakhtunkhwa' },
  { name: 'Mardan', prov: 'Khyber Pakhtunkhwa' },
  { name: 'Gujrat', prov: 'Punjab' },
  { name: 'Sahiwal', prov: 'Punjab' },
  { name: 'Rahim Yar Khan', prov: 'Punjab' },
  { name: 'Dera Ghazi Khan', prov: 'Punjab' },
  { name: 'Mirpur', prov: 'Azad Kashmir' },
  { name: 'Muzaffarabad', prov: 'Azad Kashmir' },
  { name: 'Gilgit', prov: 'Gilgit-Baltistan' },
  { name: 'Skardu', prov: 'Gilgit-Baltistan' },
  { name: 'Turbat', prov: 'Balochistan' },
  { name: 'Dera Ismail Khan', prov: 'Khyber Pakhtunkhwa' }
];
