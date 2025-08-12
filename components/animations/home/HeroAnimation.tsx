"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

export default function HeroAnimation() {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll("path");

    if (paths) {
      gsap.fromTo(
        paths,
        {
          drawSVG: "0%",
          opacity: 0,
        },
        {
          drawSVG: "100%",
          opacity: 1,
          duration: 2,
          stagger: 0.3,
          ease: "power2.inOut",
        }
      );

      // Glow pulse animation
      paths.forEach((path) => {
        // Apply initial glow filter
        path.setAttribute("filter", "url(#glow)");

        gsap.to(path, {
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          onUpdate: function () {
            const blur = 6 + Math.sin(this.progress() * Math.PI) * 6;
            const feGaussian = svgRef.current?.querySelector("#glow-blur");
            if (feGaussian) {
              feGaussian.setAttribute("stdDeviation", blur.toString());
            }
          },
        });
      });
    }

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      const rotateY = deltaX * 0.02;
      const rotateX = -deltaY * 0.02;

      gsap.to(wrapper, {
        rotateY,
        rotateX,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="w-[300px] md:w-[400px] lg:w-[500px] mx-auto will-change-transform"
    >
      <svg
        ref={svgRef}
        width="605"
        height="773"
        viewBox="0 0 605 773"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
            <feMorphology
              in="SourceAlpha"
              operator="dilate"
              radius="2"
              result="dilated"
            />
            <feGaussianBlur
              id="glow-blur"
              in="dilated"
              stdDeviation="4"
              result="blurred"
            />{" "}
            {/* Added id here */}
            <feFlood floodColor="#D7AFFF" floodOpacity="1" result="color" />
            <feComposite
              in="color"
              in2="blurred"
              operator="in"
              result="glowColor"
            />
            <feMerge>
              <feMergeNode in="glowColor" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M215.266 0V0.0179946C265.889 ..."
          fill="url(#paint0_radial_142_808)"
        />
        <path d="M0 657.661L604.083 ..." fill="url(#paint1_radial_142_808)" />
        <path
          d="M602.583 451.067L1.5 ..."
          stroke="url(#paint2_linear_142_808)"
          strokeOpacity="0.1"
          strokeWidth="3"
        />

        <defs>
          <radialGradient
            id="paint0_radial_142_808"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(444.177 357.993) rotate(-142.926) scale(740.65 551.516)"
          >
            <stop stopColor="#4A007C" /> {/* A more visible purple */}
            <stop offset="1" stopColor="#1B0036" />{" "}
            {/* Still dark, but with a starting point */}
          </radialGradient>
          <radialGradient
            id="paint0_radial_142_808"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(444.177 357.993) rotate(-142.926) scale(740.65 551.516)"
          >
            <stop stopColor="#4A007C" /> {/* A more visible purple */}
            <stop offset="1" stopColor="#1B0036" />{" "}
            {/* Still dark, but with a starting point */}
          </radialGradient>
          <linearGradient
            id="paint2_linear_142_808"
            x1="48.3954"
            y1="65.6321"
            x2="351.364"
            y2="161.76"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#D7AFFF" />
            <stop offset="1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
