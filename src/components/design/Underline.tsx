import Image from 'next/image'
import React from 'react'

function Underline({className}: {className?: string}) {
  return (
    <Image
      src="/images/design/underline.svg"
      alt="Underline Decoration"
      width={200}
      height={100}
      className={className}
    />
  )
}

export default Underline