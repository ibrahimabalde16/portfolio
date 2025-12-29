import React from "react"
import Navbar from "./components/Navbar"
import Accueil from "./components/Accueil"
import Apropos from "./components/Apropos"
import Experiences from "./components/Experience"
import Project from "./components/project"
import Footer from "./components/Footer"
import Formulaire from './components/contact'
import { Contact } from "lucide-react"
export default function App() {
  return (
               <div className="p-5 md:px.[15%]">
                    <Navbar/>
                    <Accueil/>
                    <Apropos/>

                    <div className="p-2 md:px.[10%]">
                        <Experiences/>
                    </div>

                    <div className="p-2 md:px.[10%]">
                      <Project/>
                    </div>  
                    <Footer/>
                </div>
    
  )
}
