
import React from 'react'
import Child from './Child.jsx'

const Parent = () => {
  return (
    <div>
      <h1>Student Details</h1>

      <Child
        name="Vetri"
        email="vetri@example.com"
        mobile={9876543210}
        mark={[99, 98, 99.5, 100, 98.5]}
        dept={{PL:"JS",Stack:"MERN"}}
        isActive={true}
      />

      <hr />

      <Child
        name="Paviya"
        email="paviya@example.com"
        mobile={9876543210}
        mark={[99, 98, 99.5, 100, 98.5]}
        dept={{PL:"Rust",Stack:"MEAN"}}
        isActive={false}
      />
    </div>
  )
}

export default Parent
