import Image from 'next/image'

const CustomizationReview = ({className}: {className?: string}) => {
  return (
    <Image
      src="/images/design/customization-services.svg"
      alt="Customization Service Illustration"
      width={100}
      height={100}
      className={`object-cover ${className}`}
      priority
    />
  )
}

export default CustomizationReview