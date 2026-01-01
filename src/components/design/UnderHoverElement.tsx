import Image from 'next/image'
import React from 'react'

const UnderHoverElement = ({ className }: { className?: string }) => {
  return (
    <Image
      src="/images/design/hover-under.svg"
      alt="Travel destination - beautiful landscape"
      width={100}
      height={100}
      className={`object-cover ${className}`}
      priority
    />
  )
}

export default UnderHoverElement