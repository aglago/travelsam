import Image from 'next/image'

const LocalEventsIcon = ({className}: {className?: string}) => {
  return (
    <Image
      src="/images/design/local-events.svg"
      alt="Local Events Illustration"
      width={100}
      height={100}
      className={`object-cover ${className}`}
      priority
    />
  )
}

export default LocalEventsIcon