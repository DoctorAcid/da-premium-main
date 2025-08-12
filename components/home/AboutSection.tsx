"use client";

import React from "react";
import PrimaryCard from "../common/cards/PrimaryCard";
import PrimaryGridContainer from "../common/containers/PrimaryGridContainer";
import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <PrimaryGridContainer className="relative grid grid-rows-2">
      {/* <FloatingCard className="w-full h-[400px] bg-background-light dark:bg-background-dark border-[1px] border-border-light dark:border-border-dark p-8">
            <div className="text-white z-10 relative">
              <h2 className="text-xl font-bold mb-2">Floating Card</h2>
              <p>This card has a 3D tilt and a floating glow.</p>
            </div>
            <div className="absolute top-4 right-4 w-20 h-20 bg-purple-500 rounded-full blur-2xl opacity-70 pointer-events-none" />
          </FloatingCard> */}
      <motion.div
        initial={{ height: "0" }}
        animate={{ height: "100%" }}
        transition={{ duration: 1 }}
        className="absolute w-full bg-border-dark border-[1px] border-border-dark"
      ></motion.div>

      <div className="grid grid-cols-3 w-full -mt-[1px]">
        <PrimaryCard
          title1="trust"
          title2="90%"
          description="Trust us for their next project"
          delay={1.5}
          bg
        />
        <PrimaryCard
          title1="projects"
          title2="200+"
          description="Building quality products is a challenge, but we’ve done it over 200 times!"
          delay={2}
        />
        <PrimaryCard
          title1="started"
          title2="2020"
          description="In 4 years,we’ve built impactful businesses"
          delay={3}
        />
      </div>

      <div className="grid grid-cols-2 w-full -mt-[1px]">
        <PrimaryCard
          title1="location"
          title2="Sri Lanka"
          description="DA Premium is based in Sri Lanka, bringing creativity world wide!"
          delay={4}
        />
        <PrimaryCard
          title1="services"
          title2="All in One"
          description="You will find complete solutions for all your business needs"
          delay={5}
        />
      </div>
    </PrimaryGridContainer>
  );
};

export default AboutSection;
