"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import { motion, useInView } from "framer-motion";

interface SplitLineTextProps {
  children: React.ReactElement<{ children: string }>;
  delay?: number;
}

const SplitLineText: React.FC<SplitLineTextProps> = ({
  children,
  delay = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });
  const Tag = children.type;
  const text = children.props.children;

  useEffect(() => {
    if (isInView && containerRef.current) {
      const split = new SplitType(containerRef.current, {
        types: "lines",
        lineClass: "split-line",
      });

      gsap.fromTo(
        split.lines,
        {
          x: -100,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          delay,
          ease: "power3.out",
        }
      );
    }
  }, [isInView, delay]);

  return (
    <Tag>
      <motion.span
        ref={containerRef}
        className="split"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        style={{ visibility: isInView ? "visible" : "hidden" }}
      >
        {text}
      </motion.span>
    </Tag>
  );
};

export default SplitLineText;
