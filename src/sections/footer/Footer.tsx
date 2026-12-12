
import { motion } from "motion/react";
import { ArrowUp, Heart, Code2 } from "lucide-react";
import { Link } from "react-router-dom";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
            >
              <Code2 className="h-6 w-6 text-primary" />
              Portfolio<span className="text-primary">.</span>
            </Link>

            <p className="mt-2 text-sm text-text-secondary">
              Building experiences through code and creativity.
            </p>
          </motion.div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {navigation.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
              >
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Back to top */}
          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-white"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.a>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-text-muted">
            © {currentYear} Portfolio. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-sm text-text-muted">
            Made with <Heart size={14} className="fill-red-500 text-red-500" />
          </p>

        </div>

      </div>
    </footer>
  );
}
