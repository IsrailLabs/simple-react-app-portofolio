
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Rocket,
  Sparkles,
} from "lucide-react";

type ExperienceItem = {
  number: string;
  role: string;
  type: string;
  period: string;
  description: string;
  highlights: string[];
  icon: React.ElementType;
  current?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    number: "01",
    role: "Freelance Developer",
    type: "Independent Client Work",
    period: "Freelance",
    description:
      "Working independently with clients to understand their requirements and develop practical web solutions. Focusing on responsive interfaces, functionality, and delivering projects that meet client needs.",
    highlights: [
      "Understanding client requirements",
      "Developing responsive websites",
      "Building interactive user interfaces",
      "Delivering project-focused solutions",
    ],
    icon: BriefcaseBusiness,
    current: true,
  },
  {
    number: "02",
    role: "Self-Taught Developer",
    type: "Independent Learning",
    period: "Ongoing",
    description:
      "Building my development knowledge through continuous learning, technical exploration, and hands-on coding. Exploring frontend and backend technologies to strengthen my full-stack development skills.",
    highlights: [
      "Learning React and TypeScript",
      "Exploring Node.js and Express",
      "Understanding databases and APIs",
      "Improving programming and problem-solving",
    ],
    icon: GraduationCap,
    current: true,
  },
  {
    number: "03",
    role: "Personal Project Development",
    type: "Practical Experience",
    period: "Ongoing",
    description:
      "Applying my knowledge by building practical applications from scratch. Experimenting with real-world features, application architecture, authentication, database integration, and modern development workflows.",
    highlights: [
      "Developing full-stack applications",
      "Implementing authentication systems",
      "Working with REST APIs and databases",
      "Exploring real-world application architecture",
    ],
    icon: Rocket,
    current: true,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative isolate overflow-hidden bg-background py-28 text-foreground sm:py-36"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -right-48 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-24"
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-primary">
              Experience & Growth
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_340px]">
            <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
              My journey,
              <br />
              <span className="font-serif italic font-normal text-primary">
                my progress.
              </span>
            </h2>

            <p className="pb-2 text-sm leading-8 text-text-secondary sm:text-base">
              Every project, every challenge, and every new
              skill has been part of my journey as a developer.
              Here's how I'm growing through real-world work
              and independent learning.
            </p>
          </div>
        </motion.div>

        {/* Journey Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute bottom-8 left-[19px] top-8 w-px bg-border sm:left-[23px]" />

          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-8 left-[19px] top-8 w-px bg-primary sm:left-[23px]"
          />

          <div className="space-y-16">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                  }}
                  className="relative grid gap-8 pl-14 sm:pl-20 lg:grid-cols-[260px_1fr] lg:gap-20"
                >
                  {/* Timeline Marker */}
                  <div className="absolute left-0 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-background sm:h-12 sm:w-12">
                    <Icon
                      size={19}
                      strokeWidth={1.6}
                      className="text-primary"
                    />
                  </div>

                  {/* Left information */}
                  <div>
                    <span className="font-mono text-xs tracking-widest text-primary">
                      /{item.number}
                    </span>

                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
                      {item.type}
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      {item.role}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="text-xs font-medium text-text-secondary">
                        {item.period}
                      </span>

                      {item.current && (
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-success">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                          Ongoing
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right information */}
                  <div className="border-t border-border pt-7 lg:border-t-0 lg:pt-0">
                    <p className="max-w-2xl text-sm leading-8 text-text-secondary sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-7">
                      <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.25em] text-text-muted">
                        Key Activities
                      </p>

                      <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        {item.highlights.map((highlight) => (
                          <div
                            key={highlight}
                            className="flex items-start gap-3 text-sm text-text-secondary"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            {highlight}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 h-px w-full bg-border" />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 flex flex-col justify-between gap-6 border-t border-border pt-9 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-3">
            <Sparkles size={18} className="text-primary" />
            <p className="font-serif text-xl italic text-text-secondary sm:text-2xl">
              Still learning. Still building. Just getting started.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            Let's connect
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
