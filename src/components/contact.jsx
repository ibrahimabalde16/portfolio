import React from "react"
const Formulaire=()=>{
    return(<div>
        <form action="" className="bg-info">
            <input type="text" placeholder="votre nom complet ici" className="bg-success-800"/>
            <input type="email"  placeholder="votre mail ici"/>
            <input type="submit"/>
        </form>
    </div>)
}
export default Formulaire()