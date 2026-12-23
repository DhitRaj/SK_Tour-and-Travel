import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Lucknow to Varanasi Cab | Kashi Vishwanath & Ganga Aarti Taxi',
  description:
    'Book Lucknow to Varanasi cab via Purvanchal Expressway starting ₹7,500 (624 km round trip). Clean AC sedans, Innova Crysta, Urbania & Tempo Traveller for Kashi darshan & Sarnath.',
}

export default function LucknowToVaranasiPage() {
  return (
    <ServiceLandingPage
      currentPath="/lucknow-to-varanasi-cab"
      badge="Expressway Spiritual Tour"
      title="Lucknow to Varanasi (Kashi) Cab"
      subtitle="Fast, smooth highway travel from Lucknow to Varanasi via Purvanchal Expressway. Ideal for Kashi Vishwanath Corridor, Dashashwamedh Ghat Ganga Aarti & Sarnath."
      routeMeta="312 km via Purvanchal Exp · ~5.5 hrs"
      startingPrice="₹7,500"
      priceUnit="per sedan (624 km RT)*"
      waMessage="Namaste, mujhe Lucknow se Varanasi (Kashi) cab / 2D-1N package book karna hai."
      highlights={[
        'Smooth high-speed commute via Purvanchal Expressway',
        'Available for One-Way drops, Round Trips & 2 Days / 1 Night tours',
        'Chauffeurs guide you to best ghat access for evening Ganga Aarti',
        'Optional add-on stops at Sarnath, Kal Bhairav & Sankat Mochan',
        'Comfortable reclining seats ideal for senior citizens & families',
        '24/7 dispatch support directly on call & WhatsApp',
      ]}
      fares={[
        ['Swift Dzire / Amaze (Sedan)', '4+1 Seats', '₹7,500* (₹12/km · 624 km RT)'],
        ['Maruti Ertiga / Carens', '6+1 Seats', '₹8,750* (₹14/km · 624 km RT)'],
        ['Toyota Innova Crysta', '7+1 Seats', '₹11,250* (₹18/km · 624 km RT)'],
        ['Force Tempo Traveller', '12–26 Seats', 'From ₹26/km'],
        ['Force Urbania (VIP)', '10–17 Seats', 'From ₹32/km'],
      ]}
      faqs={[
        [
          'Which route is fastest from Lucknow to Varanasi?',
          'Purvanchal Expressway is the fastest and smoothest route, taking roughly 5 to 5.5 hours.',
        ],
        [
          'What is the minimum km billing for outstation?',
          'Per our official SK Tour and Travels billing terms, outstation trips have a minimum billing of 250 km per day.',
        ],
        [
          'Can we combine Ayodhya and Prayagraj with Varanasi?',
          'Yes! Our Grand UP Pilgrimage Circuit covers Lucknow → Ayodhya → Prayagraj → Varanasi smoothly.',
        ],
      ]}
    />
  )
}
