import React from "react";

interface TitleProps {
tilte:string
}

const Title =({tilte})=>{
    return(<h1 className="uppercase font-bold mb-6 text-center items-center p-2 mb-10 md:mb-32 ">
            {tilte}
    </h1>)
}
export default Title