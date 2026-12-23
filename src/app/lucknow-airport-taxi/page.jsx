import ServiceLandingPage from '../../components/ServiceLandingPage'

export const metadata = {
  title: 'Lucknow Airport Taxi (Amausi LKO) | Flat ₹799 Pickup & Drop',
  description:
    '24/7 punctual Lucknow Airport (Amausi / CCSIA) taxi service. Flat ₹799 sedan pickup & drop across Hazratganj, Gomti Nagar, Alambagh, Charbagh & LDA Colony.',
}

export default function LucknowAirportTaxiPage() {
  return (
    <ServiceLandingPage
      currentPath="/lucknow-airport-taxi"
      badge="24/7 On-Time Guarantee"
      title="Lucknow Airport Taxi (Amausi LKO)"
      subtitle="Reliable, fixed-fare airport pickup and drop service across Lucknow. Chauffeurs arrive 15 minutes early — even for 3 AM and 4 AM flights."
      routeMeta="Amausi Airport (LKO) ↔ All Lucknow Areas"
      startingPrice="₹799"
      priceUnit="flat sedan*"
      waMessage="Namaste, mujhe Lucknow Amausi Airport pickup/drop taxi book karni hai."
      highlights={[
        'Guaranteed 15-minute early arrival for stress-free flight catch',
        'Dedicated service from LDA Colony, Kanpur Road, Alambagh & Gomti Nagar',
        'Transparent flat airport rates — zero late-night app surge pricing',
        'Flight delay tracking & courteous luggage assistance',
        'Clean AC sedans, Ertiga, Innova Crysta & large group vans available',
        'Direct airport-to-Ayodhya & airport-to-Varanasi outstation transfers',
      ]}
      fares={[
        ['Executive Sedan (Dzire / Amaze)', '4+1 Seats', '₹799 Flat*'],
        ['Family MUV (Ertiga / Carens)', '6+1 Seats', '₹1,200 Flat*'],
        ['Toyota Innova Crysta', '7+1 Seats', '₹1,600 Flat*'],
        ['Force Urbania / Tempo', '10–26 Seats', 'Custom Quote'],
      ]}
      faqs={[
        [
          'Are early morning 4 AM airport cabs available?',
          'Yes! We operate 24/7 and confirm your driver details upfront via WhatsApp before your pickup.',
        ],
        [
          'Do you provide cabs directly from Lucknow Airport to Ayodhya?',
          'Yes, direct Amausi Airport pickup to Ayodhya Ram Mandir is available for families and VIP guests.',
        ],
        [
          'What about local duty billing if I need multiple stops?',
          'Standard local full-day rules apply after 6 hours / 60 km.',
        ],
      ]}
    />
  )
}
