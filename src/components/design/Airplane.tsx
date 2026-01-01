import Image from "next/image";
import React from "react";

const Airplane = ({className}: {className?: string}) => {
  return (
    <Image
      src="/images/design/plane.svg"
      alt="Airplane Illustration"
      width={100}
      height={100}
      className={className}
    />
  );
};

export default Airplane;
