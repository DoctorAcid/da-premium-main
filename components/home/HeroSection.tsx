"use client";

import React from "react";
import PrimaryGridContainer from "../common/containers/PrimaryGridContainer";
import RevealFromBottom from "../animations/RevealFromBottom";
import SplitLineText from "../animations/SplitLineText";
import SecondaryButton from "../common/buttons/SecondaryButton";
import RevealOpacity from "../animations/RevealOpacity";
import Image from "next/image";
import HeroAnimation from "../animations/home/HeroAnimation";

const HeroSection = () => {
  return (
    <PrimaryGridContainer className="grid grid-cols-2 p-20 ">
      <div className="flex flex-col justify-between h-[60vh]">
        <div className="flex flex-col w-full mb-8">
          <SplitLineText>
            <h1>we make</h1>
          </SplitLineText>
          <SplitLineText delay={0.2}>
            <h1>brands unique</h1>
          </SplitLineText>
        </div>
        <RevealFromBottom className="flex flex-col gap-4">
          <SplitLineText delay={0.4}>
            <p>
              High-end websites, digital marketing, and branding for brave and
              ambitious clients.
            </p>
          </SplitLineText>
          <SecondaryButton>Start a Project</SecondaryButton>
        </RevealFromBottom>
      </div>

      <RevealFromBottom delay={1} className="flex items-center justify-center">
        {/* <HeroAnimation /> */}
        <Image
          width={512}
          height={564}
          src="/images/home/heroLogo.png"
          alt=""
          quality={100}
        />
      </RevealFromBottom>
    </PrimaryGridContainer>
  );
};

export default HeroSection;
