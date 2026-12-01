import useCounter from "./customhook-child";
 
export default function Ch(){
    const{count,inc,dec,reset}=useCounter()
             
    return (
        <div>
            <h1>count      {count}</h1>
            <button onClick={inc}>INCREASE</button>
            <button onClick={dec}>DECREASE</button>
            <button onClick={reset}>RESET</button>
        </div>
    )



}