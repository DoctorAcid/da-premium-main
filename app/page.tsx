"use client";

import SplitLineText from "@/components/animations/SplitLineText";
import PrimaryCard from "@/components/common/cards/PrimaryCard";
import SecondaryCard from "@/components/common/cards/SecondaryCard";
import PrimaryGridContainer from "@/components/common/containers/PrimaryGridContainer";
import SectionDivider from "@/components/common/Dividers/SectionDivider";
import AboutSection from "@/components/home/AboutSection";
import HeroSection from "@/components/home/HeroSection";
import Image from "next/image";
import company_data from "@/data/companies/CompaniesData";
import TitleCard from "@/components/common/cards/TitleCard";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center pt-18 ">
      <div className="w-full max-w-[1828px] px-3 flex flex-col">
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <PrimaryGridContainer className="grid grid-rows-2 -mt-[1px]">
          <TitleCard>
            <div className="w-1/2 flex h-full items-center">
              <SplitLineText>
                <h3>We’ve supported 200+ companies in reaching their goals.</h3>
              </SplitLineText>
            </div>
          </TitleCard>
          <div className="grid grid-cols-4 w-full">
            {company_data.map((company, index) => {
              return (
                <SecondaryCard
                  key={index}
                  delay={index / 4}
                  className="flex items-center justify-center"
                >
                  <Image
                    width={210}
                    height={40}
                    alt=""
                    src={company.logo}
                    quality={100}
                  />
                </SecondaryCard>
              );
            })}
          </div>
        </PrimaryGridContainer>
      </div>
    </main>
  );
}
