"use client";

import React from "react";

const SectionDivider = () => {
  return (
    <div className="flex justify-center w-full h-20 -mt-[1px] border-[1px] border-border-light dark:border-border-dark">
      <div className="absolute left-0 right-0 -mt-[1px] h-20 border-y-[1px] border-border-light dark:border-border-dark" />
    </div>
  );
};

export default SectionDivider;
