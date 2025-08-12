"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";

type PrimaryButtonProps = {
  children: string;
  onClick?: () => void;
};

const PrimaryButton: React.FC<PrimaryButtonProps> = ({ children, onClick }) => {
  const [hovered, setHovered] = useState(false);
  const letters = children.toUpperCase().split("");

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-fit h-[48px] flex gap-1 items-center justify-center px-8 py-3 border bg-primary hover:bg-background-light dark:hover:bg-background-dark border-border-light dark:border-border-dark text-text-dark dark:hover:text-text-dark hover:text-text-light text-[14px] tracking-[0.24em] font-medium uppercase cursor-pointer transition-all ease-out duration-300 overflow-hidden"
    >
      <div className="w-full h-full min-h-[22px] flex gap-1">
        {letters.map((letter, index) => (
          <span
            key={index}
            className="relative inline-block w-[0.75em] h-[1em]"
          >
            {/* Top Letter */}
            <motion.span
              initial={{ y: 10 }}
              animate={{ y: hovered ? "-200%" : "0%" }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              className="absolute left-0 top-0"
            >
              {letter}
            </motion.span>

            {/* Bottom Letter */}
            <motion.span
              initial={{ y: "100%" }}
              animate={{ y: hovered ? "0%" : "200%" }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              className="absolute left-0 top-0"
            >
              {letter}
            </motion.span>
          </span>
        ))}
      </div>
    </button>
  );
};

export default PrimaryButton;
