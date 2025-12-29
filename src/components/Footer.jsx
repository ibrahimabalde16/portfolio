import React from "react";
import { Mail, Linkedin, Github } from "lucide-react";
import Title from "./Title";

const Footer = () => {
  return (
    <footer className="bg-base-200 mt-24 pt-16 pb-8 px-6">
      <div
        id="Contacts"
        className="max-w-5xl mx-auto flex flex-col items-center gap-10"
      >
        {/* Titre */}
        <Title tilte="Me contacter" />

        {/* Réseaux */}
        <div className="flex gap-6">
          <a
            href="mailto:ibrahimabalde16@gmail.com"
            className="p-4 rounded-full bg-base-100 shadow-md hover:shadow-xl hover:text-accent transition"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/ibrahima-balde-3b543136a"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full bg-base-100 shadow-md hover:shadow-xl hover:text-accent transition"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>

          <a
            href="https://github.com/ibrahimabalde16"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-full bg-base-100 shadow-md hover:shadow-xl hover:text-accent transition"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
        </div>

        {/* Signature */}
        <div className="text-center">
          <h3 className="text-xl font-bold">
            Balde <span className="text-accent">Ibrahima</span>
          </h3>
          <p className="text-sm text-gray-500">
            Développeur Web Fullstack (Junior)
          </p>
        </div>

        {/* Ligne */}
        <div className="w-full h-px bg-gray-300 opacity-40"></div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Balde Ibrahima — Tous droits réservés
        </p>
      </div>
    </footer>
  );
};

export default Footer;
