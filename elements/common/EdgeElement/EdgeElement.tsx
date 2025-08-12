"use client";

import AngledRectSvg from "@/layout/svg/AngledRectSvg";
import React from "react";

type EdgeElementProps = {
  variant?: string | "default";
};

const EdgeElement = ({ variant }: EdgeElementProps) => {
  if (variant === "header") {
    return (
      <div className="absolute px-3 -bottom-[5px] w-full max-w-[1828px] flex justify-between items-center">
        <div className="-ml-[4px]">
          <AngledRectSvg />
        </div>
        <div className="-mr-[4px]">
          <AngledRectSvg />
        </div>
      </div>
    );
  }
  return (
    <div className="absolute z-10 -bottom-[4px] w-full max-w-[1828px] flex justify-between items-center">
      <div className="-ml-[5px]">
        <AngledRectSvg />
      </div>
      <div className="-mr-[5px]">
        <AngledRectSvg />
      </div>
    </div>
  );
};

export default EdgeElement;
