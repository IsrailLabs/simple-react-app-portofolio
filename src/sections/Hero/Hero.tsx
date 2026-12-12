
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Mail,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import profileImage from "../../assets/images/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-background"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          {/* Availability Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
            </span>

            <span className="text-sm font-medium text-text-secondary">
              Available for opportunities
            </span>
          </div>

          {/* Introduction */}
          <p className="mb-3 text-lg font-medium text-text-secondary">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Israil Ansari<span className="text-primary">.</span>
          </h1>

          {/* Profession */}
          <h2 className="mt-5 text-2xl font-bold leading-snug text-text-secondary sm:text-3xl">
            Full Stack Developer
            <span className="text-primary"> & UI Enthusiast</span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary">
            I build modern, responsive and user-friendly web applications
            with a focus on clean code, great user experiences and
            scalable solutions.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-button px-6 py-3.5 font-semibold text-button-text transition-all duration-300 hover:-translate-y-1 hover:bg-button-hover"
            >
              View Projects
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <span className="text-sm font-medium text-text-muted">
              Follow me
            </span>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-text-secondary transition-colors hover:text-primary"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-text-secondary transition-colors hover:text-primary"
            >
              <FaLinkedin size={21} />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Background Decoration */}
          <div className="absolute -inset-5 rounded-[2rem] bg-primary/10 blur-3xl" />

          {/* Image Container */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-2xl">
            <img
              src={profileImage}
              alt="My profile"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating Label */}
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-border bg-surface px-5 py-4 shadow-xl">
            <p className="text-sm font-medium text-text-muted">
              Best on
            </p>
            <p className="mt-1 font-bold text-foreground">
              UI/UX Developer
            </p>
          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-muted transition-colors hover:text-primary md:flex"
      >
        <span className="text-xs font-medium uppercase tracking-widest">
          Scroll Down
        </span>
        <ArrowDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}
