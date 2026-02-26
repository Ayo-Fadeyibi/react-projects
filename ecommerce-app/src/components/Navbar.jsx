import React from 'react'
import '../css/Navbar.css'
import { IoCartOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { IoSearch } from "react-icons/io5";

const Navbar = () => {
  return (
    <div className="navbar">
        <div className="logo">
            <h1>E.COM</h1>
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
            <div className="profileHover">
                 <CgProfile size={20} className='profile-icon'/>
                    <div className="profileHoverContent">   
                        <p>My Profile</p>
                        <p>My Orders</p>
                        <p>My Wishlist</p>
                        <p>My Cart</p>
                        <p>Login</p>
                    </div>  
            </div>
        </div>
    </div>
  )
}

export default Navbar