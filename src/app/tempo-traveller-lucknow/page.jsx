import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Tempo Traveller & Force Urbania in Lucknow | 12–26 Seater Hire',
  description:
    'Rent 12, 17 & 26 seater AC Tempo Traveller and VIP Force Urbania in Lucknow for Ayodhya Yatra, Varanasi trips, weddings & corporate group travel.',
  alternates: { canonical: '/tempo-traveller-lucknow' },
  openGraph: {
    title: 'Tempo Traveller & Force Urbania in Lucknow | SK TOUR & TRAVEL',
    description: 'Hire 12–26 seater Tempo Traveller & VIP Force Urbania from ₹26/km in Lucknow.',
    url: '/tempo-traveller-lucknow',
    type: 'website',
  },
}

export default function TempoTravellerLucknowPage() {
  return (
    <ServiceLandingPage
      currentPath="/tempo-traveller-lucknow"
      badge="Group Yatra & VIP Travel"
      title="Tempo Traveller & Force Urbania in Lucknow"
      subtitle="Spacious pushback AC Tempo Travellers (12 / 17 / 26 seater) and VIP Force Urbania vans (10 / 13 / 17 seater) for family yatras, corporate events & weddings."
      routeMeta="Local, Outstation & All-India Permit"
      startingPrice="₹26/km"
      priceUnit="outstation rate"
      waMessage="Namaste, mujhe Lucknow mein Tempo Traveller / Force Urbania book karni hai."
      highlights={[
        'Clean pushback recliner seats with generous legroom & AC vents',
        'Dedicated luggage bay for suitcases & yatra bags',
        'LED entertainment screen & quality audio system on Tempo Travellers',
        'VIP Force Urbania cabins with USB charging & ambient lighting',
        'Experienced interstate drivers with valid commercial permits',
        '35 / 45 / 52 seater AC Luxury Tourist Buses also available for weddings',
      ]}
      fares={[
        ['Force Tempo Traveller (12/17/26)', '12–26 Seats', 'From ₹26/km'],
        ['Local Lucknow Tempo Package', '12–26 Seats', '₹5,500 / Day*'],
        ['Ayodhya Group Yatra Tempo', '12–26 Seats', 'Starting ₹7,550* + Tolls (290 km RT)'],
        ['Force Urbania VIP Van', '10–17 Seats', 'From ₹32/km'],
        ['AC Luxury Tourist Bus', '35–52 Seats', 'Custom Quote'],
      ]}
      faqs={[
        [
          'What is the difference between Tempo Traveller and Force Urbania?',
          'Tempo Traveller is best for budget-friendly 12–26 seat group yatras. Force Urbania offers ultra-quiet, modern VIP international-class cabins for 10–17 passengers.',
        ],
        [
          'Do you provide buses for weddings & corporate trips in Lucknow?',
          'Yes, we supply 35, 45 & 52 seater air-suspension AC tourist buses across Lucknow and UP.',
        ],
        [
          'Is advance required to confirm a Tempo Traveller booking?',
          'Yes, a small token advance confirms your vehicle date; any advance paid is clearly recorded on the official duty slip.',
        ],
      ]}
    />
  )
}
