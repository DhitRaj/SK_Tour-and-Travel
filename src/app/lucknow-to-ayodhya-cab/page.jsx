import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Lucknow to Ayodhya Cab | Same Day Ram Mandir Darshan Taxi',
  description:
    'Book Lucknow to Ayodhya cab starting ₹3,250 (270 km round trip). Spotless Swift Dzire, Ertiga, Innova Crysta & Tempo Traveller via NH-27 for Shri Ram Mandir & Saryu Aarti darshan.',
}

export default function LucknowToAyodhyaPage() {
  return (
    <ServiceLandingPage
      currentPath="/lucknow-to-ayodhya-cab"
      badge="Most Popular Pilgrimage Route"
      title="Lucknow to Ayodhya Cab Service"
      subtitle="Comfortable same-day return and multi-day darshan cabs from Lucknow to Shri Ram Janmabhoomi Mandir, Hanuman Garhi, Kanak Bhavan & Saryu Aarti via NH-27."
      routeMeta="135 km via NH-27 · ~2.5 to 3 hrs"
      startingPrice="₹3,250"
      priceUnit="per sedan (270 km RT)*"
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
        ['Swift Dzire / Amaze (Sedan)', '4+1 Seats', '₹3,250* (₹12/km · 270 km RT)'],
        ['Maruti Ertiga / Kia Carens', '6+1 Seats', '₹3,800* (₹14/km · 270 km RT)'],
        ['Toyota Innova Crysta', '7+1 Seats', '₹4,850* (₹18/km · 270 km RT)'],
        ['Force Tempo Traveller', '12–26 Seats', 'Starting ₹7,000* (₹26/km)'],
        ['Force Urbania (VIP)', '10–17 Seats', 'From ₹32/km'],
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
