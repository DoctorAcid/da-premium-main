"use client";

import SplitLineText from "@/components/animations/SplitLineText";
import TileSvg from "@/svg/common/TileSvg";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import RevealFromBottom from "@/components/animations/RevealFromBottom";

type SecondaryCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  bg?: boolean | false;
  bgImage?: Array<string>;
};

const SecondaryCard = ({
  children,
  className,
  delay,
  bg,
  bgImage = [
    "/images/common/gradientBackground/bg-gradient-dark.jpg",
    "/images/common/gradientBackground/bg-gradient-light.jpg",
  ],
}: SecondaryCardProps) => {
  return (
    <div
      className={`relative -mt-[1px] -mx-[1px] bg-background-light dark:bg-background-dark border-[1px] border-border-light dark:border-border-dark`}
    >
      <TileSvg className="z-10 top-0 left-0 -ml-[5px] -mt-[5px]" />
      <TileSvg className="z-10 top-0 right-0 -mr-[5px] -mt-[5px]" />
      <TileSvg className="z-10 bottom-0 left-0 -ml-[5px] -mb-[5px]" />
      <TileSvg className="z-10 bottom-0 right-0 -mr-[5px] -mb-[5px]" />

      <RevealFromBottom
        delay={delay}
        className={`${
          className ? className : "flex flex-col"
        } w-full h-full z-10 flex flex-col gap-8 justify-between p-8`}
      >
        {children}
      </RevealFromBottom>

      {bg && (
        <>
          {bgImage.map((image, index) => {
            return (
              <Image
                key={index}
                fill
                objectFit="cover"
                objectPosition="center"
                src={image}
                alt=""
                quality={100}
                className={
                  index === 0 ? "hidden dark:flex" : "flex dark:hidden"
                }
              />
            );
          })}
        </>
      )}
    </div>
  );
};

export default SecondaryCard;
