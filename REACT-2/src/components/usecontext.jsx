import { createContext } from "react";


import Home from "./usecontextchild";

 export const vari=createContext()

export  default function Parent(){
    let username="salim"

    return(
        <div>
            <vari.Provider value={username}>
                <Home />
            </vari.Provider>

        </div>
    )

}