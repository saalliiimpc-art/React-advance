import { useContext } from "react";

import { Variablee } from "./usecontext";

export default function Home(){
    const name= useContext(Variablee);
    return (
        <h1>hello{name}</h1>
    )
}