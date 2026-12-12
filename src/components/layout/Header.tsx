
import { motion } from "motion/react";
import { Link } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";
import Navigation from "./Navigation";
import MobileMenu from "./MobileMenu";

type HeaderPropType = {
  appname?: string;
};

export default function Header({
  appname = "Portfolio",
}: HeaderPropType) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-tight text-foreground transition-colors duration-200 hover:text-primary"
        >
          {appname}
          <span className="text-primary">.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center md:flex">
          <Navigation />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>

      </nav>
    </motion.header>
  );
}
