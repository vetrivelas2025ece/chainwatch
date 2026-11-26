
import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="nav">

      <h1 className="heading">ChainWatch</h1>

      <ul className="nav-list">
        <li className="list">Home</li>
        <li className="list">About</li>
        <li className="list">Services</li>
        <li className="list">Contact</li>
      </ul>

    </nav>
  )
}

export default Navbar
