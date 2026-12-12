
import { Link } from "react-router-dom";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skill", href: "#skill" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

export default function Navigation() {
  return (
    <div className="flex items-center gap-8">
      {navigation.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          className="
            text-sm
            font-medium
            text-text-secondary
            transition-colors
            duration-200
            hover:text-primary
          "
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
