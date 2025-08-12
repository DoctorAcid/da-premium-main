"use client";

import EdgeElement from "@/elements/common/EdgeElement/EdgeElement";
import { motion, useInView } from "framer-motion";
import React, { useRef } from "react";

type PrimaryGridContainerProps = {
  children?: React.ReactNode;
  className?: string;
};

const PrimaryGridContainer = ({
  children,
  className,
}: PrimaryGridContainerProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative flex flex-col items-center border-x-[1px] border-border-light dark:border-border-dark"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`w-full ${
          className ? className : "grid grid-cols-1 p-12"
        }  `}
      >
        {children}
      </motion.div>
      <EdgeElement />
    </motion.div>
  );
};

export default PrimaryGridContainer;
