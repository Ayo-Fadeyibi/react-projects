import React from 'react'
import '../css/Navbar.css'
import { IoCartOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoSearch } from "react-icons/io5";

const Navbar = () => {
  return (
    <div className="navbar">
        <div className="logo">
            <h1>E.com</h1>
        </div>
        <div className="links">
            <p>Shop</p>
            <p>On sale</p>
            <p>New Arrivals</p>
            <p>Brands</p>
        </div>
        <div className="searchBox">
            <IoSearch size={20}/>
            <input type="text" placeholder='Search for products, brands and more'/>
        </div>
        <div className="cartAndProfile">
            <IoCartOutline size={20}/>
            <CgProfile size={20}/>
        </div>
    </div>
  )
}

export default Navbar