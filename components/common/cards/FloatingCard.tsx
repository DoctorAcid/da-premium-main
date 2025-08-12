"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  floatingChildClassName?: string;
}

export default function FloatingCard({
  children,
  className = "",
  floatingChildClassName = "",
}: FloatingCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const floatChild = floatRef.current;

    if (!wrapper || !floatChild) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      const rotateY = deltaX * 0.04;
      const rotateX = -deltaY * 0.04;

      gsap.to(wrapper, {
        x: deltaX * 0.03,
        y: deltaY * 0.03,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.to(floatChild, {
        x: deltaX * 0.03,
        y: deltaY * 0.03,
        duration: 0.6,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(wrapper, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.8,
        ease: "power2.out",
      });
      gsap.to(floatChild, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    wrapper.addEventListener("mousemove", handleMouseMove);
    wrapper.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      wrapper.removeEventListener("mousemove", handleMouseMove);
      wrapper.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`relative perspective-[1000px] transition-transform duration-500 ease-out ${className}`}
    >
      <div
        ref={floatRef}
        className={`absolute will-change-transform pointer-events-none ${floatingChildClassName}`}
      >
        {/* Floating child goes here */}
        <div className="relative z-10">{children}</div>
      </div>

      {/* Actual content */}
    </div>
  );
}
