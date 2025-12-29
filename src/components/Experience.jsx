import React from "react";
import Title from "./Title";

import imgHTML from "/images/html.svg";
import imgCSS from "/images/css.svg";
import imgJS from "/images/js.png";
import imgREACT from "/images/react.svg";
import imgBOOTSTRAP from "/images/bootstrap.svg";
import imgNODE from "/images/node.svg";
import imgTAILWIND from "/images/tailwindcss.svg";

import Ist from "/images/ist.png";

const langages = [
  { id: 1, name: "HTML", image: imgHTML },
  { id: 2, name: "CSS", image: imgCSS },
  { id: 3, name: "JavaScript", image: imgJS },
  { id: 4, name: "React", image: imgREACT },
  { id: 5, name: "Node.js", image: imgNODE },
  { id: 6, name: "Tailwind CSS", image: imgTAILWIND },
  { id: 7, name: "Bootstrap", image: imgBOOTSTRAP },
];

const experiences = [
  {
    id: 1,
    title: "Formation en Sécurité Informatique",
    periode: "2024",
    description: [
      "Détection des vulnérabilités d’un système informatique",
      "Sensibilisation aux bonnes pratiques de sécurité",
    ],
    image: Ist,
  },
  {
    id: 2,
    title: "Formation en Développement Web",
    periode: "2024",
    description: [
      "Conception d’une application de suivi budgétaire",
      "Développement d’interfaces web dynamiques",
    ],
    image: Ist,
  },
  {
    id: 3,
    title: "Formation en Montage de Projet",
    periode: "2023",
    description: [
      "Réalisation d’un plan de projet",
      "Analyse des étapes de mise en œuvre d’un projet",
    ],
    image: Ist,
  },
];

const Experiences = () => {
  return (
    <section id="Experiences" className="bg-base-200 py-20 px-6">
      <Title tilte="Compétences & Expériences" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mt-12">
        {/* Skills */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center md:text-left">
            Compétences techniques
          </h3>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-6">
            {langages.map((lang) => (
              <div
                key={lang.id}
                className="flex flex-col items-center bg-base-100 p-4 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="w-16 h-16 flex items-center justify-center">
                  <img
                    src={lang.image}
                    alt={lang.name}
                    className="object-contain w-full h-full"
                  />
                </div>
                <span className="mt-3 text-sm font-semibold">
                  {lang.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Experiences */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center md:text-left">
            Expériences & Formations
          </h3>

          <div className="flex flex-col gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="bg-base-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={exp.image}
                    alt="Institut"
                    className="w-12 h-12 object-contain"
                  />
                  <div>
                    <h4 className="text-lg font-bold">
                      {exp.title}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {exp.periode}
                    </span>
                  </div>
                </div>

                <ul className="list-disc ml-6 mt-4 text-gray-600 text-sm">
                  {exp.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experiences;
