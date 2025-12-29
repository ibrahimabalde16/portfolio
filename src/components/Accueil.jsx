import React from "react";
import { MailPlus, Download } from "lucide-react";
import img from "/images/balde.jpg";

const Accueil = () => {
  return (
    <section
      id="Accueil"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-12 px-6 md:px-20"
    >
      {/* Texte */}
      <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-xl">
        <span className="text-accent font-semibold mb-2">
         Bonjour, je m'appelle
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Balde <span className="text-accent">Ibrahima</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-500 mt-2">
          Étudiant en Génie Informatique — Licence 4
        </h2>

        <p className="mt-6 text-gray-600 leading-relaxed">
          Développeur <strong>Fullstack débutant</strong>, passionné par la
          création d’applications web modernes avec{" "}
          <span className="text-accent font-medium">React</span> et{" "}
          <span className="text-accent font-medium">Node js</span>.
          <br />
          Je suis disponible pour des projets, stages ou collaborations.
        </p>

        {/* Boutons */}
        <div className="flex gap-4 mt-8 flex-wrap justify-center md:justify-start">
          <a
            href="#Contacts"
            className="btn btn-accent flex items-center gap-2 px-6"
          >
            <MailPlus className="w-5 h-5" />
            Contactez-moi
          </a>

          <a
            href="https://drive.google.com/file/d/1EuTcI5-DGTbYZrdLoaCGUcU7Zw-KD-lZ/view?usp=drivesdk"
            className="btn btn-outline btn-accent flex items-center gap-2 px-6"
          >
            <Download className="w-5 h-5" />
            Télécharger CV
          </a>
        </div>
      </div>

      {/* Image */}
      <div className="relative">
        <div className="absolute inset-0 bg-accent rounded-full blur-3xl opacity-20"></div>

        <img
          src={img}
          alt="Balde Ibrahima"
          className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-accent shadow-2xl"
        />
      </div>
    </section>
  );
};

export default Accueil;
