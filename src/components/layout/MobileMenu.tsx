
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Home", href: "#home", number: "01" },
  { label: "About", href: "#about", number: "02" },
  { label: "Skills", href: "#skill", number: "03" },
  { label: "Experience", href: "#experience", number: "04" },
  { label: "Projects", href: "#projects", number: "05" },
  { label: "Contact", href: "#contact", number: "06" }
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="
          relative z-50 rounded-xl border border-border
          bg-surface p-2.5 text-foreground
          transition-colors hover:text-primary
        "
      >
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Full Width Menu */}
      <div
        className={`
          absolute left-0 right-0 top-full z-40
          overflow-hidden border-b border-border
          bg-background shadow-xl
          transition-all duration-300 ease-in-out
          ${isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
          }
        `}
      >
        <div className="mx-auto max-w-7xl px-6 py-6">

          {/* Navigation Links */}
          <nav className="flex flex-col">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className="
                  group flex items-center justify-between
                   py-4
                  text-text-secondary
                  transition-colors
                  hover:text-primary
                "
              >
                <div className="flex items-center gap-5">

                  <span className="text-base font-medium">
                    {item.label}
                  </span>
                </div>

                <ArrowUpRight
                  size={18}
                  className="
                    text-text-muted
                    transition-all
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                    group-hover:text-primary
                  "
                />
              </Link>
            ))}
          </nav>

        </div>
      </div>
    </div>
  );
}
