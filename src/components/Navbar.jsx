import React, { useState } from "react";
import { Container, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Accueil", href: "#Accueil" },
    { name: "À propos", href: "#Apropos" },
    { name: "Expériences", href: "#Experiences" },
    { name: "Projets", href: "#project" },
    { name: "Contact", href: "#Contacts" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-base-100/80 backdrop-blur shadow-sm">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#Accueil" className="flex items-center text-xl font-bold">
          <Container className="mr-2 text-accent" />
          Balde <span className="text-accent ml-1">DEV</span>
        </a>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="font-medium text-gray-600 hover:text-accent transition"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-base-100 shadow-md">
          <ul className="flex flex-col items-center gap-4 py-6">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-lg font-medium hover:text-accent"
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
