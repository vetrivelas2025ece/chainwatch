import React,{ useState} from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    const Inc=()=>{
        setCount(count => count+1);
        setCount(count=>count+1);
        setCount(count=>count+1);

    }
    const reset=()=>{
        setCount(0);
    }
  return (
    <div><h1>Counter Application</h1>
    <p>Count: {count}</p>
    <button onClick={Inc}>Increment</button>
    {/* <button onClick={()=>setCount(count-1)}>Decrement </button>
    <button onClick={reset}>Reset</button>
    <button onClick={()=>setCount(count*2)}>Count:{count*2}</button> */}
    </div>

  )
}

export default Counter 