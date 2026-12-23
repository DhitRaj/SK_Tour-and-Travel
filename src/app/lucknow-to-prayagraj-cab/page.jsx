import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Lucknow to Prayagraj Cab | Triveni Sangam & Bade Hanumanji Taxi',
  description:
    'Book Lucknow to Prayagraj cab via NH-30 starting ₹5,150 (430 km round trip + tolls). Clean AC Swift Dzire, Ertiga, Innova Crysta & Tempo Traveller for Sangam snan.',
  alternates: { canonical: '/lucknow-to-prayagraj-cab' },
  openGraph: {
    title: 'Lucknow to Prayagraj Cab | SK TOUR & TRAVEL',
    description: 'Comfortable NH-30 cabs from Lucknow to Triveni Sangam starting ₹5,150* + tolls.',
    url: '/lucknow-to-prayagraj-cab',
    type: 'website',
  },
}

export default function LucknowToPrayagrajPage() {
  return (
    <ServiceLandingPage
      currentPath="/lucknow-to-prayagraj-cab"
      badge="Holy Sangam Route"
      title="Lucknow to Prayagraj (Sangam) Cab"
      subtitle="Smooth, direct cab service from Lucknow to Triveni Sangam, Lete Hue Bade Hanuman Mandir, Anand Bhavan & Alopi Devi Shaktipeeth via NH-30 (Raebareli)."
      routeMeta="~215 km via NH-30 · ~4 hrs"
      startingPrice="₹5,150"
      priceUnit="per sedan (430 km RT) + tolls*"
      waMessage="Namaste *SK TOUR & TRAVEL*,\nI want to book a Lucknow to Prayagraj (Triveni Sangam) cab. Please share details."
      highlights={[
        'Fast NH-30 highway commute via Raebareli',
        'Direct drop close to Triveni Sangam boat ghat access',
        'Ideal for same-day Sangam snan or 2 Days / 1 Night family trip',
        'Senior citizen friendly halts & verified polite chauffeurs',
        'Spotless AC Dzire, Ertiga, Innova Crysta, Urbania & Tempo Traveller',
        'Combine easily with Ayodhya & Varanasi pilgrimage circuit',
      ]}
      fares={[
        ['Swift Dzire / Amaze (Sedan)', '4+1 Seats', '₹5,150* + Tolls (430 km RT)'],
        ['Maruti Ertiga / Carens', '6+1 Seats', '₹6,000* + Tolls (430 km RT)'],
        ['Toyota Innova Crysta', '7+1 Seats', '₹7,750* + Tolls (430 km RT)'],
        ['Force Tempo Traveller', '12–26 Seats', 'From ₹26/km + Tolls'],
        ['Force Urbania (VIP)', '10–17 Seats', 'From ₹32/km + Tolls'],
      ]}
      faqs={[
        [
          'How long does Lucknow to Prayagraj take by road?',
          'Via NH-30 (Raebareli), the ~215 km drive takes approximately 4 hours depending on traffic.',
        ],
        [
          'Can we do Prayagraj Sangam snan and return the same day?',
          'Yes! Leaving early morning around 5–6 AM lets you comfortably complete Sangam snan, Bade Hanumanji darshan, and return by evening.',
        ],
        [
          'Are tolls, parking & night charges included?',
          'Toll tax & parking are extra at actuals with receipts. A driver night charge of ₹300/night applies only after 10:00 PM.',
        ],
      ]}
    />
  )
}
