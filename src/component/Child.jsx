
import React from 'react'

const Child = ({ name, email, mobile, mark,dept, isActive }) => {
  return (
    <div>
      <h2>Name: {name}</h2>
      <p>Email: {email}</p>
      <p>Mobile: {mobile}</p>
      <h2>Department</h2>
      <p>Programming Language: {dept.PL}</p>
      <p>Full Stack: {dept.Stack}</p>
      {mark.map((m,i)=><p key={i}>{`Mark ${i + 1}: ${m}`}</p>)}

      <p>Status: {isActive ? 'Active' : 'Inactive'}
      </p>
    </div>
  )
}

export default Child
