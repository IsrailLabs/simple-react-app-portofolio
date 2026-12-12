
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  Layers3,
  Sparkles,
  Code2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import digirupee from "../../assets/images/digital-rupee.webp";
import shopse from "../../assets/images/shopse.jpg";
import portofo from "../../assets/images/portofolio.png";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    number: "01",
    title: "DigiRupee",
    category: "Full Stack Development",
    description:
      "A referral-based membership platform featuring account authentication, email verification, payment integration, referral tracking and reward management.",
    image: digirupee,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay",
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    number: "02",
    title: "ShopSe",
    category: "E-Commerce Application",
    description:
      "A modern shopping experience with product management, user authentication, shopping workflows and secure payment integration.",
    image: shopse,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    number: "03",
    title: "Portfolio",
    category: "Personal Website",
    description:
      "A responsive personal portfolio showcasing my development skills, projects, experience and creative approach to building for the web.",
    image: portofo,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
];

function ProjectLinks({
  liveUrl,
  githubUrl,
}: {
  liveUrl: string;
  githubUrl: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-5">

      <a
        href={liveUrl}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-foreground"
      >
        Live Preview
        <ExternalLink
          size={15}
          className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </a>

      <a
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-primary"
      >
        <FaGithub size={16} />
        Source Code
        <ArrowUpRight
          size={14}
          className="transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>

    </div>
  );
}

export default function Projects() {
  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden bg-background py-28 text-foreground sm:py-36"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-48 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="pointer-events-none absolute -right-48 bottom-20 -z-10 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-20"
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />

            <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-primary">
              Selected Works
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_340px]">

            <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
              My Creative
              <br />
              <span className="font-serif italic font-normal text-primary">
                projects.
              </span>
            </h2>

            <p className="pb-2 text-sm leading-8 text-text-secondary sm:text-base">
              A collection of projects where I turn ideas into
              functional digital experiences through development,
              creativity and problem-solving.
            </p>

          </div>
        </motion.div>

        {/* Featured Project */}
        {featuredProject && (
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="group mb-24 overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
          >

            {/* Featured Image */}
            <div className="relative overflow-hidden bg-surface">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={featuredProject.image}
                  alt={`${featuredProject.title} project preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </div>

              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-white backdrop-blur-md">
                <Sparkles size={14} className="text-primary" />

                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Featured Project
                </span>
              </div>

              <span className="absolute bottom-5 right-5 font-mono text-sm text-white">
                /{featuredProject.number}
              </span>
            </div>

            {/* Featured Details */}
            <div className="p-7 sm:p-10">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {featuredProject.category}
                </span>

                <span className="text-xs text-text-muted">
                  Full Stack Project
                </span>

              </div>

              <h3 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
                {featuredProject.title}
                <span className="ml-2 text-primary transition-transform group-hover:ml-4">
                  ↗
                </span>
              </h3>

              <p className="mt-5 max-w-3xl text-sm leading-8 text-text-secondary sm:text-base">
                {featuredProject.description}
              </p>

              {/* Technologies */}
              <div className="mt-7 flex flex-wrap gap-2">
                {featuredProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-text-muted transition-colors hover:border-primary hover:text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-9 border-t border-border pt-7">
                <ProjectLinks
                  liveUrl={featuredProject.liveUrl}
                  githubUrl={featuredProject.githubUrl}
                />
              </div>

            </div>
          </motion.article>
        )}

        {/* Other Projects Heading */}
        <div className="mb-10 flex items-center justify-between">

          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">
              More Creations
            </span>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Other Projects
            </h3>
          </div>

          <Layers3 size={24} className="text-primary" />

        </div>

        {/* Other Project Cards */}
        <div className="grid gap-7 md:grid-cols-2">

          {otherProjects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              className="group overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >

              {/* Project Image */}
              <div className="relative overflow-hidden bg-surface">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/60 px-4 py-2 font-mono text-xs text-white backdrop-blur-md">
                  /{project.number}
                </span>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} project`}
                  className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all duration-300 hover:scale-110"
                >
                  <ArrowUpRight size={20} />
                </a>

              </div>

              {/* Project Details */}
              <div className="p-7 sm:p-8">

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  {project.category}
                </span>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-text-secondary">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-primary hover:text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="mt-8 border-t border-border pt-6">
                  <ProjectLinks
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                  />
                </div>

              </div>

            </motion.article>
          ))}

        </div>

        {/* Closing Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 rounded-3xl border border-border bg-card p-8 sm:p-10"
        >

          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">

            <div>
              <div className="mb-4 flex items-center gap-3">
                <Code2 size={19} className="text-primary" />

                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary">
                  What's Next?
                </span>
              </div>

              <h3 className="font-serif text-2xl italic text-foreground sm:text-3xl">
                More ideas. More possibilities.
              </h3>

              <p className="mt-3 text-sm leading-7 text-text-secondary">
                Have an interesting idea? Let's build something meaningful.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
            >
              Let's Talk

              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
