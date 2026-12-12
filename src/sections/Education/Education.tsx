
import { motion } from "motion/react";
import {
  GraduationCap,
  HardHat,
  Award,
  CalendarDays,
  MapPin,
  BookOpen,
  ShieldCheck,
  Clock,
} from "lucide-react";

const education = [
  {
    number: "01",
    qualification: "Diploma in Mining Engineering",
    institution: "Khandoli Institute of Technology",
    specialization: "Mining Engineering",
    year: "2019",
    icon: GraduationCap,
  },
  {
    number: "02",
    qualification: "Secondary Education (10th)",
    institution: "JAC Board",
    specialization: "Secondary School Education",
    year: "2013",
    result: "75%",
    icon: BookOpen,
  },
];

const professionalBackground = [
  {
    number: "01",
    role: "Underground Work Experience",
    organization: "Mining Industry",
    duration: "1 Year",
    description: "Underground mining work experience as PDPT.",
  },
  {
    number: "02",
    role: "Underground Mining Experience",
    organization: "Moonidih Colliery",
    duration: "2 Years",
    description:
      "Professional underground work experience at Moonidih Colliery.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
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
              My Background
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1fr_340px]">
            <h2 className="text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
              Education &
              <br />
              <span className="font-serif italic font-normal text-primary">
                experience.
              </span>
            </h2>

            <p className="pb-2 text-sm leading-8 text-text-secondary sm:text-base">
              My educational foundation, professional journey,
              and certifications that have shaped my knowledge
              and experience in the mining industry.
            </p>
          </div>
        </motion.div>

        {/* Education Section */}
        <div className="mb-24">

          <div className="mb-10 flex items-center gap-4">
            <GraduationCap className="text-primary" size={22} />

            <h3 className="text-2xl font-semibold tracking-tight">
              Education
            </h3>

            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-9"
                >
                  <div className="mb-8 flex items-center justify-between">

                    <span className="font-mono text-xs text-primary">
                      /{item.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>

                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-text-muted">
                    <CalendarDays size={14} />
                    {item.year}
                  </div>

                  <h4 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                    {item.qualification}
                  </h4>

                  <p className="mt-3 text-sm font-semibold text-primary">
                    {item.institution}
                  </p>

                  <p className="mt-2 text-sm leading-7 text-text-secondary">
                    {item.specialization}
                  </p>

                  {item.result && (
                    <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
                      <Award size={15} className="text-primary" />

                      <span className="text-xs font-semibold text-foreground">
                        Academic Result: {item.result}
                      </span>
                    </div>
                  )}
                </motion.div>
              );
            })}

          </div>
        </div>

        {/* Professional Background */}
        <div className="mb-24">

          <div className="mb-10 flex items-center gap-4">
            <HardHat className="text-primary" size={22} />

            <h3 className="text-2xl font-semibold tracking-tight">
              Professional Experience
            </h3>

            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {professionalBackground.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="group rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-9"
              >
                <div className="mb-8 flex items-center justify-between">

                  <span className="font-mono text-xs text-primary">
                    /{item.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <HardHat size={23} />
                  </div>

                </div>

                <div className="mb-4 flex items-center gap-2 text-xs font-medium text-primary">
                  <Clock size={14} />
                  {item.duration}
                </div>

                <h4 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {item.role}
                </h4>

                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-text-muted">
                  <MapPin size={15} className="text-primary" />
                  {item.organization}
                </p>

                <p className="mt-5 text-sm leading-8 text-text-secondary">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </div>
        </div>

        {/* Certifications */}
        <div>

          <div className="mb-10 flex items-center gap-4">
            <Award className="text-primary" size={22} />

            <h3 className="text-2xl font-semibold tracking-tight">
              Certifications
            </h3>

            <span className="h-px flex-1 bg-border" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">

              <div className="flex items-start gap-5">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <ShieldCheck size={27} />
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                    Professional Certification
                  </span>

                  <h4 className="mt-3 text-2xl font-semibold tracking-tight">
                    First Aid Certificate
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    First Aid Training Certification
                  </p>
                </div>

              </div>

              <div className="flex shrink-0 items-center gap-3 self-start rounded-full border border-success/20 bg-success/5 px-5 py-3 sm:self-center">
                <ShieldCheck size={17} className="text-success" />

                <span className="text-xs font-bold uppercase tracking-wider text-success">
                  Certified
                </span>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
