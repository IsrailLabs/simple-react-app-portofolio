
import { motion } from "motion/react";
import {
  ArrowDownRight,
  Code2,
  Database,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";

type Skill = {
  name: string;
  level: number;
  color: string;
};

type Category = {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  skills: Skill[];
};

const categories: Category[] = [
  {
    id: "01",
    title: "Frontend",
    description: "Interface & experience",
    icon: Code2,
    skills: [
      { name: "HTML5", level: 95, color: "#E34F26" },
      { name: "CSS3", level: 90, color: "#1572B6" },
      { name: "JavaScript", level: 85, color: "#F7DF1E" },
      { name: "TypeScript", level: 75, color: "#3178C6" },
      { name: "React.js", level: 85, color: "#61DAFB" },
      { name: "Tailwind CSS", level: 90, color: "#06B6D4" },
    ],
  },
  {
    id: "02",
    title: "Backend",
    description: "Logic & architecture",
    icon: Server,
    skills: [
      { name: "Node.js", level: 75, color: "#5FA04E" },
      { name: "Express.js", level: 75, color: "#888888" },
      { name: "REST API", level: 80, color: "#8B5CF6" },
    ],
  },
  {
    id: "03",
    title: "Database",
    description: "Data & persistence",
    icon: Database,
    skills: [
      { name: "MongoDB", level: 80, color: "#47A248" },
      { name: "MySQL", level: 70, color: "#4479A1" },
      { name: "Mongoose", level: 75, color: "#880000" },
    ],
  },
  {
    id: "04",
    title: "Development Tools",
    description: "Workflow & productivity",
    icon: Wrench,
    skills: [
      { name: "Git", level: 80, color: "#F05032" },
      { name: "GitHub", level: 85, color: "#888888" },
      { name: "VS Code", level: 95, color: "#007ACC" },
      { name: "Postman", level: 80, color: "#FF6C37" },
      { name: "npm", level: 75, color: "#CB3837" },
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function Skill() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-background py-28 text-foreground sm:py-36"
    >
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -right-52 top-10 -z-10 h-[550px] w-[550px] rounded-full bg-primary/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Intro */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mb-24"
        >
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-[0.35em] text-primary">
              The Craft & Technology
            </span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
                Skills that
                <br />
                <span className="font-serif italic font-normal text-primary">
                  shape ideas.
                </span>
              </h2>
            </div>

            <div className="lg:pb-3">
              <p className="text-sm leading-8 text-text-secondary sm:text-base">
                A carefully evolving toolkit for building
                meaningful digital experiences — from the
                first line of code to the final deployment.
              </p>

              <div className="mt-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
                <Sparkles size={15} className="text-primary" />
                My technical universe
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured Stack */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-24 border-y border-border py-8 sm:py-10"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
                Primary ecosystem
              </span>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                MERN Stack
              </h3>

              <p className="mt-2 text-sm text-text-muted">
                Full-stack JavaScript development
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 sm:gap-8">
              {[
                { name: "MongoDB", mark: "M", color: "#47A248" },
                { name: "Express", mark: "E", color: "#888888" },
                { name: "React", mark: "R", color: "#61DAFB" },
                { name: "Node.js", mark: "N", color: "#5FA04E" },
              ].map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2.5"
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-sm font-bold"
                    style={{ color: item.color }}
                  >
                    {item.mark}
                  </span>

                  <span className="text-sm font-medium text-text-secondary">
                    {item.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skill Categories */}
        <div className="space-y-0">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="grid gap-9 border-b border-border py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-16"
              >
                {/* Category title */}
                <div>
                  <div className="mb-6 flex items-center gap-4">
                    <span className="font-mono text-xs text-primary">
                      {category.id}
                    </span>

                    <span className="h-px w-8 bg-border" />

                    <Icon
                      size={18}
                      strokeWidth={1.5}
                      className="text-text-muted"
                    />
                  </div>

                  <h3 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm text-text-muted">
                    {category.description}
                  </p>
                </div>

                {/* Skill progress */}
                <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: skillIndex * 0.06,
                      }}
                      className="group"
                    >
                      <div className="mb-3 flex items-end justify-between gap-3">
                        <span className="text-sm font-semibold tracking-tight text-text-secondary transition-colors duration-300 group-hover:text-foreground">
                          {skill.name}
                        </span>

                        <span className="font-mono text-xs text-text-muted transition-colors group-hover:text-primary">
                          {skill.level}
                          <span className="ml-0.5 text-[10px]">%</span>
                        </span>
                      </div>

                      <div className="relative h-[3px] overflow-hidden bg-border">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.25,
                            delay: 0.2 + skillIndex * 0.07,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="relative h-full"
                          style={{
                            background: `linear-gradient(90deg, ${skill.color}, var(--color-primary))`,
                          }}
                        >
                          <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_12px_rgba(255,255,255,0.35)]" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-6 pt-12 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-serif text-2xl italic text-text-secondary sm:text-3xl">
              Curiosity is my greatest tool.
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-text-muted">
              Always learning. Always building.
            </p>
          </div>

          <a
            href="#projects"
            className="group inline-flex items-center gap-3 text-sm font-semibold text-primary"
          >
            Explore my work
            <ArrowDownRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
