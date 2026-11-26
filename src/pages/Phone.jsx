import React,{useContext} from 'react'
import NameContext from "../Hooks/NameContext"

const Phone = () => {
  const {name}=useContext(NameContext);
  return (
    <div>Name from Context:{name}</div>
  )
}

export default Phone