import React,{useReducer} from 'react'
import {Button} from '@/components/ui/button';

const reducer=(state,action)=>{
 switch(action.type){
    case "INC":
        return{count:state.count+1};
        break;
    case "DEC":
        return{count:state.count-1};
        break;
    case "Reset":
        return{count:0};
    default:
        return state;
 }
}
const Reducer = () => {
    const [state,dispatch]= useReducer(reducer,{count:0})
  return (
    <div>
        <h1>Count :{state.count}</h1>
        <Button variant = "destructive" onClick={()=>dispatch({type:"INC"})}>➕</Button>
        <Button onClick={()=>dispatch({type:"DEC"})}>➖</Button>
        <Button variant = "ghost" onClick={()=>dispatch({type:"Reset"})}>🔁</Button>

    </div>
  )
}

export default Reducer