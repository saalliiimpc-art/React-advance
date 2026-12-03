import { useState, useMemo } from "react"

export default function Memo(){

    const [count,setCount] = useState(0)
    const [number,setNumber] = useState(5)

    const result = useMemo(()=>{
        console.log("Calculation running")

        return number * 10

    },[number])

    return(
        <>
            <h1>Count: {count}</h1>

            <button onClick={()=>setCount(count+1)}>
                Increase Count
            </button>

            <h1>Number: {number}</h1>

            <button onClick={()=>setNumber(number+1)}>
                Increase Number
            </button>

            <h2>Result: {result}</h2>
        </>
    )
}