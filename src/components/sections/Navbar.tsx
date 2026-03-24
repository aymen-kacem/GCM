import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/Logo_GCM.png";

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "À propos", href: "#apropos" },
  { label: "Services", href: "#services" },
  { label: "Qualité", href: "#qualite" },
  { label: "Projets", href: "#projets" },
  { label: "Clients", href: "#clients" },
  { label: "Technologies", href: "#technologies" },
  { label: "Équipe", href: "#equipe" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-navy-light/30">
      <div className="container mx-auto flex items-center justify-between h-24 px-4 transition-all duration-300">
        <a href="#accueil" className="flex items-center gap-2 group">
          <div className="h-20 py-1 flex items-center">
            <img
              src={logo}
              alt="GCM Tunisia Logo"
              className="h-full w-auto object-contain transition-all duration-500 filter drop-shadow-md group-hover:drop-shadow-lg"
            />
          </div>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-primary-foreground/80 hover:text-accent text-sm font-medium px-3 py-2 rounded-md transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-primary-foreground"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-primary/98 backdrop-blur-md border-t border-navy-light/30">
          <ul className="flex flex-col py-4 px-4 gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-primary-foreground/80 hover:text-accent text-sm font-medium px-3 py-2 rounded-md transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
