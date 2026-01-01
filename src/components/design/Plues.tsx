import Image from "next/image";
import React from "react";

const Pluses = ({className}: {className?: string}) => {
  return (
    <Image
      src="/images/design/pluses.svg"
      alt="Pluses Illustration"
      width={100}
      height={100}
      className={className}
    />
  );
};

export default Pluses;
