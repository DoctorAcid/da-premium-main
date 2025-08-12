"use client";

import { useInView, motion, delay } from "framer-motion";
import React, { useRef } from "react";

type RevealTopProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
};

const RevealFromTop = ({
  children,
  delay = 0.2,
  duration = 1,
  className = "",
}: RevealTopProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default RevealFromTop;
