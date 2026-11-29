import { useReducer } from "react";
import counterReducer from "../reducers/counterReducer";

function Counter(){
const[count,dispatch]=useReducer(counterReducer,0);

function increaseCount(){
    dispatch({
        type:"add"
    })
}

function decreaseCount(){
    dispatch({
        type:"sub"
    })
}

function resetCount(){
    dispatch({
        type:"reset"
    })
}


return(
    <div>
        <h1>{count}</h1>
        <button onClick={()=>increaseCount()}>+</button>
        <button onClick={()=>decreaseCount()}>-</button>
        <button onClick={()=>resetCount()}>Reset</button>
    </div>
);

}

export default Counter;