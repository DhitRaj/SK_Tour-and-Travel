import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Lucknow to Naimisharanya Cab | Chakra Teerth Divine Yatra Taxi',
  description:
    'Book Lucknow to Naimisharanya cab starting ₹3,000 (min 250 km/day rule + tolls). Comfortable elderly-friendly AC cabs for Chakra Teerth & Maa Lalita Devi darshan.',
  alternates: { canonical: '/lucknow-to-naimisharanya-cab' },
  openGraph: {
    title: 'Lucknow to Naimisharanya Cab | SK TOUR & TRAVEL',
    description: 'Peaceful same-day Chakra Teerth & Lalita Devi darshan cab from Lucknow.',
    url: '/lucknow-to-naimisharanya-cab',
    type: 'website',
  },
}

export default function LucknowToNaimisharanyaPage() {
  return (
    <ServiceLandingPage
      currentPath="/lucknow-to-naimisharanya-cab"
      badge="Pious Teerth Yatra"
      title="Lucknow to Naimisharanya Cab"
      subtitle="Peaceful same-day pilgrimage cab from Lucknow to sacred Chakra Teerth, Maa Lalita Devi Shaktipeeth, Vyas Gaddi, Dadheech Kund & Hanuman Garhi via Sitapur."
      routeMeta="~105 km via Sitapur · ~2 to 2.5 hrs"
      startingPrice="₹3,000"
      priceUnit="per sedan (min 250 km) + tolls*"
      waMessage="Namaste *SK TOUR & TRAVEL*,\nI want to book a Lucknow to Naimisharanya same-day return cab. Please share details."
      highlights={[
        'Doorstep pickup across Lucknow including LDA Colony, Gomti Nagar & Hazratganj',
        'Very comfortable, gentle highway route ideal for senior citizens',
        'Visit Chakra Teerth, Maa Lalita Devi, Vyas Gaddi & Hanuman Garhi smoothly',
        'Courteous chauffeurs experienced with temple timings & rituals',
        'AC Swift Dzire, Ertiga, Innova Crysta & group Tempo Traveller options',
        'Same-day return comfortably within 8–9 hours',
      ]}
      fares={[
        ['Swift Dzire / Amaze (Sedan)', '4+1 Seats', '₹3,000* + Tolls (min 250 km)'],
        ['Maruti Ertiga / Carens', '6+1 Seats', '₹3,500* + Tolls (min 250 km)'],
        ['Toyota Innova Crysta', '7+1 Seats', '₹4,500* + Tolls (min 250 km)'],
        ['Force Tempo Traveller', '12–26 Seats', '₹6,500* + Tolls (min 250 km)'],
      ]}
      faqs={[
        [
          'Why is Naimisharanya billed at 250 km?',
          'Per our official SK Tour and Travels duty-slip billing rules, all outstation trips carry a minimum billing of 250 km per day (even though round trip is ~210 km).',
        ],
        [
          'How much time is needed for a full Naimisharanya darshan?',
          'A comfortable same-day return trip including travel takes about 8 to 9 hours from Lucknow.',
        ],
        [
          'Are toll tax & parking included in the quote?',
          'Toll tax & parking are extra at actuals with receipts. Night charge of ₹300/night applies only after 10:00 PM.',
        ],
      ]}
    />
  )
}
