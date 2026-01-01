import Image from 'next/image'

const CalculatedWeather = ({className}: {className?: string}) => {
  return (
    <Image
      src="/images/design/calculated-weather.svg"
      alt="Calculated Weather Illustration"
      width={100}
      height={100}
      className={`object-cover ${className}`}
      priority
    />
  )
}

export default CalculatedWeather