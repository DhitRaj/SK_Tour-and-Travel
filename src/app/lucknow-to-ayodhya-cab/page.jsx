import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Lucknow to Ayodhya Cab | Same Day Ram Mandir Darshan Taxi',
  description:
    'Book Lucknow to Ayodhya cab starting ₹3,500 (290 km round trip + tolls). Spotless Swift Dzire, Ertiga, Innova Crysta & Tempo Traveller via NH-27 for Shri Ram Mandir & Saryu Aarti darshan.',
  alternates: { canonical: '/lucknow-to-ayodhya-cab' },
  openGraph: {
    title: 'Lucknow to Ayodhya Cab | SK TOUR & TRAVEL',
    description: 'Same-day Ram Mandir darshan cabs from Lucknow via NH-27 starting ₹3,500* + tolls.',
    url: '/lucknow-to-ayodhya-cab',
    type: 'website',
  },
}

export default function LucknowToAyodhyaPage() {
  return (
    <ServiceLandingPage
      currentPath="/lucknow-to-ayodhya-cab"
      badge="Most Popular Pilgrimage Route"
      title="Lucknow to Ayodhya Cab Service"
      subtitle="Comfortable same-day return and multi-day darshan cabs from Lucknow to Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhavan & Saryu Aarti via NH-27."
      routeMeta="~145 km via NH-27 · ~2.5 to 3 hrs"
      startingPrice="₹3,500"
      priceUnit="per sedan (290 km RT) + tolls*"
      waMessage="Namaste, mujhe Lucknow se Ayodhya Ram Mandir darshan cab book karni hai."
      highlights={[
        'Doorstep pickup across Lucknow including Airport, Charbagh & LDA Colony',
        'Verified chauffeurs familiar with Ayodhya VIP & senior citizen entry points',
        'Spotless AC vehicles: Dzire, Ertiga, Innova Crysta, Urbania & Tempo Traveller',
        'Early morning 5–6 AM departures so you catch calm darshan & evening Saryu Aarti',
        'Clear transparent billing — zero surge fees or surprise markups',
        'Safe family & elderly-friendly highway halts whenever needed',
      ]}
      fares={[
        ['Swift Dzire / Amaze (Sedan)', '4+1 Seats', '₹3,500* + Tolls (290 km RT)'],
        ['Maruti Ertiga / Kia Carens', '6+1 Seats', '₹4,050* + Tolls (290 km RT)'],
        ['Toyota Innova Crysta', '7+1 Seats', '₹5,200* + Tolls (290 km RT)'],
        ['Force Tempo Traveller', '12–26 Seats', '₹7,550* + Tolls (290 km RT)'],
        ['Force Urbania (VIP)', '10–17 Seats', 'From ₹32/km + Tolls'],
      ]}
      faqs={[
        [
          'How long does Lucknow to Ayodhya take by cab?',
          'By NH-27, the 135 km drive usually takes 2.5 to 3 hours depending on city exit traffic.',
        ],
        [
          'Can we cover Ram Mandir, Hanuman Garhi and Saryu Aarti in one day?',
          'Yes! Start around 6:00 AM from Lucknow so you comfortably complete temple darshans and attend evening Saryu Aarti before returning.',
        ],
        [
          'Is parking and toll included?',
          'In fixed package quotes we clearly confirm toll/parking upfront on WhatsApp with zero hidden charges.',
        ],
      ]}
    />
  )
}
