"use client";

import React from "react";

type TileSvgProps = {
  className?: string;
};

const TileSvg = ({ className }: TileSvgProps) => {
  return (
    <svg
      width="9"
      height="9"
      viewBox="0 0 9 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute hidden ${className}`}
    >
      <path
        d="M4.5 0L9 4.5L4.5 9L0 4.5L4.5 0Z"
        fill="none"
        className="fill-current text-[#E5E5E5] dark:text-[#3C3C3C]"
      />
    </svg>
  );
};

export default TileSvg;
