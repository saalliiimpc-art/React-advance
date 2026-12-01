import { createContext } from "react";
import Home from "./user2";


export const Variablee=createContext();


export default function Context(){
    return(
        <Variablee.Provider value="salim">
            <Home />
            
        </Variablee.Provider>
    )
}