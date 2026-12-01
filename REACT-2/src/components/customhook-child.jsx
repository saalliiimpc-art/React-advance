import { useState } from "react";

export default function useCounter(){
    const[count,setCount]=useState(0)
    
    function inc(){
        setCount(count+1)
    }
    function dec (){
        setCount(count-1)
    }

    function reset(){
        setCount(0)
    }
    return {count,inc,dec,reset}
}