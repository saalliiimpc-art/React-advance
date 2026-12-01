import { useReducer } from "react";

export default function Red(){

    const[count,dispatch]= useReducer(reducer,0)

    function reducer(state, action ){
        if(action.type === "increment"){
            return state + 1;
        }if(action.type==="decrement"){
            return state -1;
        }if (action.type === "reset") {
            return 0;
        }
        return state;
    }
    return(
        <>
            <div>
                <h1>Count:{count}</h1>
                <button onClick={()=>dispatch({ type:"increment"})}>INCREMENT</button>
                <button onClick={()=>dispatch({type:"decrement"})}>DECREMENT</button>
                <button onClick={()=>dispatch({type:"reset"})}>RESET</button>
            </div>
        </>
    )
}