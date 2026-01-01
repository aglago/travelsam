import Image from 'next/image'

const BestFlightsIcon = ({className}: {className?: string}) => {
  return (
    <Image
      src="/images/design/best-flights.svg"
      alt="Best Flights Illustration"
      width={100}
      height={100}
      className={`object-cover ${className}`}
      priority
    />
  )
}

export default BestFlightsIcon