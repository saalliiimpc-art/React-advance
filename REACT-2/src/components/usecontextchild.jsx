
import { vari } from "./usecontext";
import { useContext } from "react";

export default function Home(){
     const username=useContext(vari)
     return(
        <h1>{username}</h1>
     )
}