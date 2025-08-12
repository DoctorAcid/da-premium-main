import React from "react";
import { useAppContext } from "@/hooks/use-app-context";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import LogoSvg from "../svg/LogoSvg";
import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import SecondaryButton from "@/components/common/buttons/SecondaryButton";
import AngledRectSvg from "../svg/AngledRectSvg";
import EdgeElement from "@/elements/common/EdgeElement/EdgeElement";
import RevelFromTop from "@/components/animations/RevealFromTop";
import { motion } from "framer-motion";

const Header = () => {
  const { sideMenuOpen, setSideMenuOpen } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <nav className="flex flex-col items-center justify-center px-8 py-2 bg-background-light dark:bg-background-dark border-b-[1px] border-border-light dark:border-border-dark fixed top-0 w-full z-50">
        <div className="w-full max-w-[1760px] flex items-center justify-between">
          <Link href="/" className="h-[56px]">
            <LogoSvg className="fill-black dark:fill-white" />
          </Link>
          <div className="md:hidden">
            <button
              onClick={() => setSideMenuOpen(!sideMenuOpen)}
              className="text-gray-700 hover:text-black focus:outline-none"
            >
              {sideMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          <div className="hidden md:flex text-black dark:text-white">
            <div className="-mr-[1px]">
              <PrimaryButton>Contact us</PrimaryButton>
            </div>
            <SecondaryButton>Menu</SecondaryButton>
          </div>

          {/* Mobile Menu */}
          {sideMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 w-full bg-background shadow-md flex flex-col space-y-4 p-4">
              <Link href="/" onClick={() => setSideMenuOpen(false)}>
                Home
              </Link>
              <Link href="/about" onClick={() => setSideMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" onClick={() => setSideMenuOpen(false)}>
                Contact
              </Link>
            </div>
          )}
        </div>
        <EdgeElement variant="header" />
      </nav>
    </motion.div>
  );
};

export default Header;
