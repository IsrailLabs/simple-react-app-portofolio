
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowDownToLine,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

import aboutImage from "../../assets/images/hero.png";
import cv from "../../assets/files/cv.pdf";

export default function About() {
  return (
    <section
      id="about"
      className="bg-surface py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            Get To Know Me
          </p>

          <h2 className="text-4xl font-extrabold text-foreground sm:text-5xl">
            About <span className="text-primary">Me</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-text-secondary">
            A little introduction about who I am, what I do,
            and what motivates me as a developer.
          </p>
        </motion.div>

        {/* About Content */}
        <div className="grid items-center gap-14 md:grid-cols-2">

          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-background">
              <img
                src={aboutImage}
                alt="About me"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Information */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-3xl font-bold leading-snug text-foreground">
              I'm a passionate developer who loves creating
              <span className="text-primary"> digital experiences.</span>
            </h3>

            <p className="mt-6 leading-8 text-text-secondary">
              I'm interested in building modern web applications
              using technologies like React, TypeScript, Node.js
              and MongoDB.
            </p>

            <p className="mt-4 leading-8 text-text-secondary">
              I enjoy learning new technologies, solving
              programming challenges and improving my skills
              through practical projects.
            </p>

            {/* Highlights */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <Code2 size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    Development
                  </h4>
                  <p className="mt-1 text-sm text-text-secondary">
                    Building modern applications
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <GraduationCap size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    Continuous Learning
                  </h4>
                  <p className="mt-1 text-sm text-text-secondary">
                    Always improving my skills
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <BriefcaseBusiness size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">
                    Practical Projects
                  </h4>
                  <p className="mt-1 text-sm text-text-secondary">
                    Learning through real projects
                  </p>
                </div>
              </div>

            </div>

            {/* CV Button */}
            <div className="mt-10">
              <Link
                to={cv}
                className="inline-flex items-center gap-2 rounded-xl bg-button px-6 py-3.5 font-semibold text-button-text transition-all duration-300 hover:-translate-y-1 hover:bg-button-hover"
                target="_blank"
>
                Download CV
                <ArrowDownToLine size={18} />
              </Link>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
