import React from "react";
import Title from "./Title";

import tailwindcss from "/images/tailwindcss.svg";
//import windev from "/images/windev.png";

const projets = [
  {
    id: 1,
    title: "Gestion de parc automobile",
    description:
      "Application permettant de gérer les véhicules, les données et le suivi d’un parc automobile.",
    technologies: ["WinDev", "Base de données"],
    image: tailwindcss,
  },
  {
    id: 2,
    title: "Portfolio personnel",
    description:
      "Site portfolio moderne présentant mes compétences, expériences et projets.",
    technologies: ["React", "Tailwind CSS"],
    image: tailwindcss,
  },
  {
    id: 3,
    title: "Plateforme artisans & producteurs",
    description:
      "Application web facilitant la vente en ligne des produits locaux et la gestion des commandes.",
    technologies: ["React", "Tailwind CSS"],
    image: tailwindcss,
  },
  {
    id: 4,
    title: "Gestion de budget personnel",
    description:
      "Application permettant d’ajouter des revenus, des dépenses et de suivre le solde en temps réel.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: tailwindcss,
  },
];

const Project = () => {
  return (
    <section id="project" className="py-20 px-6 bg-base-200">
      <Title tilte="Mes projets" />

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 md:grid-cols-3 mt-12">
        {projets.map((projet) => (
          <div
            key={projet.id}
            className="group bg-base-100 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={projet.image}
                alt={projet.title}
                className="h-56 w-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>

            {/* Contenu */}
            <div className="p-5">
              <h3 className="text-lg font-bold text-accent mb-2">
                {projet.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4">
                {projet.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {projet.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="badge badge-outline badge-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-3">
                  <a href="C:/Users/CAPTIAL%20OLDLIN%20DETA/Desktop/D-CLIC/SuiviDeBudgetPersonnel/index.html" className="btn btn-sm btn-accent" >Voir le projet</a>
                <button className="btn btn-sm btn-outline btn-accent">
                  Code source
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
