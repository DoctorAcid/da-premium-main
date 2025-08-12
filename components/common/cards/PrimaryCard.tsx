"use client";

import SplitLineText from "@/components/animations/SplitLineText";
import TileSvg from "@/svg/common/TileSvg";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type PrimaryCardProps = {
  title1: string;
  title2: string;
  delay: number;
  description: string;
  bg?: boolean | false;
  bgImage?: Array<string>;
};

const PrimaryCard = ({
  title1,
  title2,
  description,
  delay,
  bg,
  bgImage = [
    "/images/common/gradientBackground/bg-gradient-dark.jpg",
    "/images/common/gradientBackground/bg-gradient-light.jpg",
  ],
}: PrimaryCardProps) => {
  //   const boxRef = useRef<HTMLDivElement>(null);

  //   useEffect(() => {
  //     const el = boxRef.current?.querySelector(".border-draw");
  //     if (el) {
  //       gsap.fromTo(
  //         el,
  //         { scaleY: 0 },
  //         {
  //           scaleY: 1,
  //           transformOrigin: "top",
  //           duration: 1.2,
  //           ease: "power2.out",
  //           scrollTrigger: {
  //             trigger: boxRef.current,
  //             start: "top 80%",
  //           },
  //         }
  //       );
  //     }
  //   }, []);
  return (
    <div
      //   ref={boxRef}
      className="relative -mx-[1px] flex flex-col bg-background-light dark:bg-background-dark border-[1px] border-border-light dark:border-border-dark"
    >
      {/* <div className="border-draw w-[1px] h-full absolute top-0 left-0 -ml-[1px] z-10 pointer-events-none" />
      <div className="border-draw w-[1px] h-full absolute top-0 right-0 -mr-[1px] z-10 pointer-events-none" /> */}
      <TileSvg className="z-10 top-0 left-0 -ml-[5px] -mt-[5px]" />
      <TileSvg className="z-10 top-0 right-0 -mr-[5px] -mt-[5px]" />
      <TileSvg className="z-10 bottom-0 left-0 -ml-[5px] -mb-[5px]" />
      <TileSvg className="z-10 bottom-0 right-0 -mr-[5px] -mb-[5px]" />
      <div className="w-full h-full z-10 flex flex-col gap-8 justify-between p-8">
        {title1 && (
          <SplitLineText delay={delay * 0.1}>
            <h5>{title1}</h5>
          </SplitLineText>
        )}
        {title2 && (
          <SplitLineText delay={delay * 0.2}>
            <h3>{title2}</h3>
          </SplitLineText>
        )}
        {description && (
          <SplitLineText delay={delay * 0.2}>
            <p>{description}</p>
          </SplitLineText>
        )}
      </div>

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

export default PrimaryCard;
