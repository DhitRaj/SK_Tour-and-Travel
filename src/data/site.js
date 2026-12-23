export const site = {
  name: 'SK TOUR & TRAVEL',
  tagline: 'EXPLORE MORE. TRAVEL BETTER.',
  phone: '+918707058185',
  phone2: '',
  wa: '918707058185',
  email: 'sandeepmainpuri64@gmail.com',
  address: 'E-303, Sect- I, LDA Colony, Kanpur Road, Lucknow',
  rating: '4.9/5',
  google: 'https://www.google.com/maps/search/?api=1&query=SK+Tour+and+Travels+E-303+LDA+Colony+Kanpur+Road+Lucknow',
  googleReview: 'https://www.google.com/maps/search/?api=1&query=SK+Tour+and+Travels+E-303+LDA+Colony+Kanpur+Road+Lucknow',
  fb: '#',
  ig: '#',
}

// Single source of truth for route distances, tips & fare estimates (shared by Hero, Mascot & RoadTrip)
export const DEST_OPTIONS = [
  {
    id: 'ayodhya',
    label: 'Ayodhya (Ram Mandir)',
    keywords: ['ayodhya', 'ram mandir', 'faizabad'],
    km: 145,
    circuitKm: 145,
    bestRoute: 'Best Route: NH-27 (Barabanki → Ayodhya)',
    boardSub: '145 km · NH-27',
    driveTime: '~2.5–3 hrs from LKO',
    tip: 'Includes ~10 km local buffer; tolls & parking extra at actuals.',
  },
  {
    id: 'varanasi',
    label: 'Varanasi (Kashi)',
    keywords: ['varanasi', 'kashi', 'banaras', 'benaras'],
    km: 320,
    circuitKm: 440,
    bestRoute: 'Direct: Purvanchal Exp · Circuit: +130 km NH-19',
    boardSub: '320 km LKO · Purvanchal Exp',
    driveTime: '~5.5 hrs direct / ~2.5 hrs from Prayagraj',
    tip: 'Fastest via Purvanchal Exp; tolls & parking extra at actuals.',
  },
  {
    id: 'prayagraj',
    label: 'Prayagraj (Sangam)',
    keywords: ['prayagraj', 'allahabad', 'sangam'],
    km: 215,
    circuitKm: 310,
    bestRoute: 'Direct: NH-30 (Raebareli) · Circuit: +170 km NH-330',
    boardSub: '215 km LKO · NH-30',
    driveTime: '~4 hrs direct / ~3.5 hrs from Ayodhya',
    tip: 'Direct via NH-30; tolls & parking extra at actuals.',
  },
  {
    id: 'naimisharanya',
    label: 'Naimisharanya',
    keywords: ['naimisharanya', 'naimish', 'sitapur'],
    km: 105,
    circuitKm: 105,
    bestRoute: 'Best Route: Sitapur Highway',
    boardSub: '105 km · Sitapur',
    driveTime: '~2–2.5 hrs from LKO',
    tip: 'Elderly-friendly route; min 250 km/day billing + tolls extra.',
  },
  {
    id: 'lucknow',
    label: 'Lucknow City Tour (80 km)',
    keywords: ['lucknow', 'city tour', 'imambara', 'local'],
    km: 80,
    circuitKm: 0,
    isLocal: true,
    bestRoute: 'Pickup: Amausi / Charbagh / Gomti Nagar / LDA Colony',
    boardSub: 'Start Hub',
    driveTime: 'City Tour ~8-10 hrs',
    tip: 'Covers Bara Imambara, Rumi Darwaza & Chowk.',
  },
  {
    id: 'airport',
    label: 'Amausi Airport Transfer',
    keywords: ['airport', 'amausi', 'lko airport', 'flight'],
    km: 25,
    circuitKm: 0,
    isLocal: true,
    bestRoute: 'Flat City-to-Airport Pickup or Drop',
    boardSub: 'Flat ₹799*',
    driveTime: '~25–45 mins within Lucknow',
    tip: 'Flat rate city-to-airport pickup or drop.',
  },
]

// Official billing terms from SK Tour and Travels duty slip
export const MIN_OUTSTATION_KM = 250

export const billingTerms = [
  'Time & distance are calculated from our LDA Colony, Kanpur Road garage (includes small local buffer).',
  'Local ₹1,800* (Sedan): Up to 8 hrs / 80 km within Lucknow (full-day applies after 6 hrs / 60 km). Extra km at ₹12/km; parking actuals.',
  'Airport Flat ₹799* (Sedan): One-way pickup/drop between Lucknow city & Amausi Airport (up to 25 km). Airport parking extra at actuals; 30 min waiting included.',
  `Outstation trips have a minimum billing of ${MIN_OUTSTATION_KM} km per day.`,
  'Toll tax, state tax & parking charges are extra at actuals with receipts.',
  'Night charge of ₹300 per night applies after 10:00 PM (+ toll tax & parking extra at actuals).',
]

/**
 * Single source of truth for fare estimation across Hero, Mascot Fare Calc & Packages.
 * Enforces official SK Tour and Travels duty-slip minimum (250 km/day outstation).
 */
export function estimateFare({ dest, perKm = 12, roundTrip = true, days = 1 }) {
  if (!dest) return null

  if (dest.id === 'airport') {
    const fare = perKm <= 12 ? 799 : perKm <= 14 ? 1200 : perKm <= 18 ? 1600 : Math.round((799 + (perKm - 12) * 80) / 50) * 50
    return { actualKm: dest.km, billableKm: dest.km, minApplied: false, fare }
  }

  if (dest.id === 'lucknow') {
    const fare = perKm <= 12 ? 1800 : perKm <= 14 ? 2500 : perKm <= 18 ? 3400 : 5500
    return { actualKm: dest.km, billableKm: dest.km, minApplied: false, fare }
  }

  const actualKm = roundTrip ? dest.km * 2 : dest.km
  const minKm = MIN_OUTSTATION_KM * Math.max(1, days)
  const billableKm = Math.max(actualKm, minKm)
  const minApplied = billableKm > actualKm
  const fare = Math.round((billableKm * perKm) / 50) * 50

  return { actualKm, billableKm, minApplied, fare }
}

export const wa = (msg) =>
  `https://wa.me/${site.wa}?text=${encodeURIComponent(String(msg || '').trim().slice(0, 750))}`

export const mailto = (subject, body) =>
  `mailto:${site.email}?subject=${encodeURIComponent(String(subject || '').trim().slice(0, 120))}&body=${encodeURIComponent(String(body || '').trim().slice(0, 1200))}`

export const formatDateIN = (isoDate) => {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate || '-'
  const [y, m, d] = isoDate.split('-').map(Number)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${String(d).padStart(2, '0')} ${months[m - 1] || m} ${y}`
}

export const nav = [
  ['Home', '#home'],
  ['Book', '#booking'],
  ['Fleet', '#fleet'],
  ['Tours', '#packages'],
  ['Route', '#roadtrip'],
  ['Gallery', '#gallery'],
  ['Reviews', '#reviews'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
]

export const fleet = [
  {
    tag: '4+1 Passengers',
    title: 'Executive Sedan',
    sub: 'Swift Dzire, Honda Amaze, Honda City or equivalent',
    img: 'dzire-sedan',
    perKm: 12,
    seats: '4+1',
    feats: [
      'Up to 4 Passengers + 1 Driver',
      '2 Large + 2 Hand Bags',
      'Chilled Climate Control AC',
      'Ideal for Airport & Outstation',
    ],
    rates: [
      ['Outstation', '₹12 / km'],
      ['Local (8 hr / 80 km)', '₹1,800*'],
      ['Airport (1-way, ≤25 km)', '₹799 Flat*'],
    ],
  },
  {
    tag: '6+1 Passengers',
    title: 'Family MUV / Compact SUV',
    sub: 'Maruti Ertiga, Kia Carens, XL6 or equivalent',
    img: 'ertiga-carens',
    perKm: 14,
    seats: '6+1',
    feats: [
      'Up to 6 Passengers + 1 Driver',
      '3 Large Luggage Bags',
      'Dual Roof AC Vents',
      'Flexible Foldable Seating',
    ],
    rates: [
      ['Outstation', '₹14 / km'],
      ['Local (8 hr / 80 km)', '₹2,500*'],
      ['Airport (1-way, ≤25 km)', '₹1,200 Flat*'],
    ],
  },
  {
    tag: '7+1 Passengers',
    title: 'Premium Luxury MPV',
    sub: 'Toyota Innova Crysta, Hycross or equivalent',
    img: 'innova-crysta',
    perKm: 18,
    seats: '7+1',
    feats: [
      '7 to 8 Passengers + 1 Driver',
      '4+ Large Suitcases',
      'Reclining Captain Seats',
      'Supreme Highway Comfort',
    ],
    rates: [
      ['Outstation', '₹18 / km'],
      ['Local (8 hr / 80 km)', '₹3,400*'],
      ['Special', 'Ayodhya Same Day Return (290 km): ₹5,200* + Tolls'],
    ],
  },
  {
    tag: 'VIP International Class',
    title: 'Force Urbania',
    sub: '10 / 13 / 17 Seater VIP Super Luxury Van',
    img: 'force-urbania',
    perKm: 32,
    seats: '10-17',
    feats: [
      '10 to 17 Seater Executive Cabins',
      'Reclining Captain Seats',
      'Individual AC Vents & Ambient Lighting',
      'USB Sockets & Ultra-Quiet Ride',
    ],
    rates: [
      ['Outstation', 'From ₹32 / km'],
      ['Darshan', 'Ayodhya VIP Darshan: Premium Package'],
      ['Hire', 'Corporate & Celebrity Hire: Top Rated in Lucknow'],
    ],
  },
  {
    tag: 'Group Yatra Special',
    title: 'Force Tempo Traveller',
    sub: '12 / 17 / 26 Seater Luxury Coach',
    img: 'tempo-traveller',
    perKm: 26,
    seats: '12-26',
    feats: [
      '12 to 26 Seater Configurations',
      'Massive Luggage Space',
      'LED Screen & Audio System',
      'Pushback Recliner Seats',
    ],
    rates: [
      ['Outstation', 'From ₹26 / km'],
      ['Local', 'Local Tour Package: ₹5,500 / Day'],
      ['Yatra', 'Ayodhya Group Yatra (290 km RT): Starting ₹7,550* + Tolls'],
    ],
  },
  {
    tag: 'Large Groups & Weddings',
    title: 'AC Luxury Tourist Bus',
    sub: '35 / 45 / 52 Seater Air Suspension Coach',
    img: 'tourist-bus',
    perKm: 0,
    seats: '35-52',
    feats: [
      '35 to 52 Passengers',
      'Huge Under-Deck Luggage',
      'Air Suspension Ride',
      'PA System & Chilled AC',
    ],
    rates: [
      ['Wedding', 'Wedding / Event Hire: Custom Quote'],
      ['Darshan', 'Ayodhya / Varanasi Darshan: Special Group Fares'],
      ['Corporate', 'Corporate & School Trips: Best Rates in LKO'],
    ],
  },
]

export const packages = [
  {
    badge: 'Most Popular #1',
    title: 'Ayodhya Ram Mandir & Hanuman Garhi Darshan',
    shortTitle: 'Ayodhya Ram Mandir',
    dur: 'Same Day Return (12-14 Hrs)',
    route: 'Lucknow → Ayodhya → Lucknow (~145 km one-way via NH27)',
    kmOneWay: 145,
    tip: 'Start by 6:00 AM to beat midday queues and enjoy evening Saryu Aarti.',
    img: 'ayodhya',
    price: '₹3,500',
    unit: 'per sedan (290 km RT) + tolls*',
    perks: [
      'Toll tax & parking extra at actuals',
      'Chauffeurs familiar with VIP entry points',
      'Swift Dzire / Ertiga / Crysta / Tempo / Urbania',
    ],
    desc: 'Direct pickup from Lucknow. Visit the magnificent Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhavan, Dashrath Mahal, and witness the serene Saryu Aarti at Ram Ki Paidi.',
  },
  {
    badge: 'Spiritual Divine',
    title: 'Varanasi Kashi Vishwanath & Ganga Aarti',
    shortTitle: 'Varanasi & Kashi',
    dur: '2 Days / 1 Night',
    route: 'Lucknow → Purvanchal Exp → Varanasi → Sarnath (~320 km)',
    kmOneWay: 320,
    tip: 'Reach Dashashwamedh Ghat by 5:15 PM for the best view of Ganga Aarti.',
    img: 'varanasi',
    price: '₹7,700',
    unit: 'per sedan (640 km RT) + tolls*',
    perks: [
      'Fast travel via Purvanchal Expressway',
      'Morning Subah-e-Banaras Boat guidance',
      'Dzire, Innova, Urbania & Tempo options',
    ],
    desc: 'Experience the spiritual capital: Dashashwamedh Ghat evening Ganga Aarti, Kashi Vishwanath Corridor darshan, Sankat Mochan, Kal Bhairav, and historic Sarnath Buddhist stupa.',
  },
  {
    badge: 'City Sightseeing',
    title: 'Lucknow Nawabi Heritage & Gastronomy Tour',
    shortTitle: 'Lucknow Heritage',
    dur: 'Full Day (8-10 Hours)',
    route: 'Within Lucknow City Sightseeing',
    kmOneWay: 80,
    tip: 'Pair Bara Imambara & Rumi Darwaza with evening food walk in Chowk.',
    img: 'lucknow',
    price: '₹1,800',
    unit: 'per sedan (8 hr / 80 km)*',
    perks: [
      'Drivers know old Lucknow city shortcuts',
      'Chilled AC for comfort in city traffic',
      'Multiple stops & waiting included',
    ],
    desc: 'Discover the City of Nawabs: Bara Imambara (Bhool Bhulaiya), Chhota Imambara, historic Rumi Darwaza, British Residency, Ambedkar Memorial Park, Chowk Chikankari, and famous Tunday Kababi.',
  },
  {
    badge: 'Pious Teerth',
    title: 'Naimisharanya Chakra Teerth Divine Yatra',
    shortTitle: 'Naimisharanya',
    dur: 'Same Day Return (8-9 Hrs)',
    route: 'Lucknow → Sitapur (Naimisharanya) → Lucknow (~105 km)',
    kmOneWay: 105,
    tip: 'Very comfortable route for senior citizens with easy roadside halts.',
    img: 'naimisharanya',
    price: '₹3,000',
    unit: 'per sedan (min 250 km) + tolls*',
    perks: [
      'Smooth highway ride',
      'Courteous, humble religious drivers',
      'Doorstep pickup across Lucknow',
    ],
    desc: 'Pious journey to the sacred 84,000 rishi meditation site. Visit holy Chakra Teerth, Maa Lalita Devi Shaktipeeth, Vyas Gaddi, Dadheech Kund, and Hanuman Garhi with elderly-friendly stops.',
  },
  {
    badge: 'Sangam Snan',
    title: 'Prayagraj Triveni Sangam & Bade Hanumanji',
    shortTitle: 'Prayagraj Sangam',
    dur: 'Same Day or 2D/1N',
    route: 'Lucknow → NH-30 (Raebareli) → Prayagraj (~215 km)',
    kmOneWay: 215,
    tip: 'Leave early morning via NH30 for a peaceful sunrise Sangam snan.',
    img: 'prayagraj',
    price: '₹5,150',
    unit: 'per sedan (430 km RT) + tolls*',
    perks: [
      'Fast NH30 highway commute',
      'Direct drop at Sangam boat ghat',
      'Senior citizen comfortable stops',
    ],
    desc: 'Holy snan at the confluence of Ganga, Yamuna, and Saraswati. Visit Lete Hue Bade Hanuman Mandir, Anand Bhavan, Alopi Devi Shaktipeeth, and the historic Allahabad Fort perimeter.',
  },
  {
    badge: 'All-in-One Circuit',
    title: 'Grand UP Pilgrimage: Lucknow + Ayodhya + Varanasi',
    shortTitle: 'Grand UP Circuit',
    dur: '4 Days / 3 Nights',
    route: 'Lucknow → Ayodhya → Varanasi → Sarnath → Return',
    kmOneWay: 480,
    tip: 'Best value for families covering all 3 sacred cities in one smooth trip.',
    img: 'up',
    price: '₹12,000',
    unit: 'per sedan (4d × 250 km min) + tolls*',
    perks: [
      'Dedicated chauffeur 4 Days',
      'Flexible stops & rest breaks',
      'Innova Crysta, Ertiga, Urbania or Tempo',
    ],
    desc: 'The ultimate Uttar Pradesh spiritual and cultural odyssey. Dedicated vehicle 24/7 with experienced interstate chauffeur for complete peaceful temple darshans.',
  },
]

export const gallery = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8']

export const why = [
  [
    '100% On-Time Guarantee',
    'Chauffeurs arrive at your pickup address 15 minutes before departure. Never miss a flight at Amausi Airport or train at Charbagh station.',
  ],
  [
    'Strict Indian Fleet Only',
    'We deploy real Indian champions: spotless Maruti Swift Dzire, Maruti Ertiga, Toyota Innova Crysta, Force Urbania, and Force Tempo Travellers with pristine interiors.',
  ],
  [
    'Luxury Bus Services',
    'Planning marriage baarat, school picnics, or group yatras? Hire our 35, 45, and 52 seater luxury pushback air suspension tourist buses.',
  ],
  [
    'Crystal Clear Pricing',
    'Transparent per-kilometer billing or upfront packages. Absolutely no surprise surge fees or unauthorized toll markups.',
  ],
  [
    'Verified & Courteous Drivers',
    'Police-verified, background-checked chauffeurs who know every lane of Lucknow, expressways, and religious protocols for temples.',
  ],
  [
    'Instant WhatsApp Booking',
    'No tedious app downloads. Book your cab, bus, or tour in 30 seconds directly via phone call or WhatsApp.',
  ],
]

export const areas = [
  'Hazratganj',
  'Gomti Nagar',
  'Alambagh',
  'Charbagh',
  'Indira Nagar',
  'Amausi Airport',
  'Janki Puram',
  'Mahanagar',
  'Vikas Nagar',
  'Ashiyana',
  'Sushant Golf City',
  'Shaheed Path',
  'Chinhat',
  'Rajajipuram',
]

export const reviews = [
  {
    i: 'AS',
    n: 'Amit Srivastava',
    m: 'Gomti Nagar, Lucknow • Google Review',
    t: 'Family day trip to Ayodhya. Driver was polite, on time and knew the VIP entry gates.',
  },
  {
    i: 'RK',
    n: 'Rajesh Kumar Verma',
    m: 'Business Executive • Verified Customer',
    t: '17-seater Tempo Traveller for Varanasi and Ayodhya. Clean vehicle, cold AC, smooth ride.',
  },
  {
    i: 'PS',
    n: 'Pooja Sharma',
    m: 'Alambagh, Lucknow • Google Review',
    t: '4 AM airport drop. Driver reached 15 minutes early. Very responsive on WhatsApp.',
  },
]

export const offer = {
  badge: 'Special Travel Offer',
  sub: 'Cab & Tour Rental Service in Lucknow',
  title: 'Flat 10% OFF on Outstation & Ayodhya Trips!',
  note: 'Maruti Swift Dzire, Ertiga, Innova, Urbania & Tempo Travellers available',
  points: [
    'Spotless AC Indian Cabs (Dzire, Ertiga, Crysta, Urbania)',
    'Punctual Lucknow Airport & Station Transfers',
    'Transparent Per-KM Rates, Zero Surge Pricing',
  ],
}
