import React from "react";
import Title from "./Title";
import img from "/images/balde.jpg";
import {
  CalendarSync,
  Code2,
  Paintbrush,
} from "lucide-react";

const SectionApropos = [
  {
    id: 1,
    title: "Développeur web passionné",
    description:
      "Je suis un jeune passionné par le développement de sites web modernes, responsives et performants.",
    icon: <Code2 className="text-accent w-6 h-6" />,
  },
  {
    id: 2,
    title: "Fullstack débutant",
    description:
      "J’ai réalisé plusieurs projets personnels comme une application de suivi budgétaire et un générateur de mots de passe.",
    icon: <CalendarSync className="text-accent w-6 h-6" />,
  },
  {
    id: 3,
    title: "Compétences techniques",
    description:
      "Je maîtrise les bases de HTML, CSS, JavaScript, React, Tailwind CSS et Laravel.",
    icon: <Paintbrush className="text-accent w-6 h-6" />,
  },
];

const Apropos = () => {
  return (
    <section id="Apropos" className="bg-base-200 py-20 px-6">
      <Title tilte="À propos de moi" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 mt-12">
        {/* Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-accent opacity-20 blur-2xl rounded-xl"></div>
          <img
            src={img}
            alt="Balde Ibrahima"
            className="relative w-80 h-80 object-cover rounded-xl shadow-2xl"
          />
        </div>

        {/* Contenu */}
        <div className="flex flex-col gap-6 max-w-xl">
          {SectionApropos.map((section) => (
            <div
              key={section.id}
              className="flex items-start gap-4 bg-base-100 p-5 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="p-3 bg-base-200 rounded-xl">
                {section.icon}
              </div>

              <div>
                <h3 className="text-lg font-bold mb-1">
                  {section.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {section.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apropos;
