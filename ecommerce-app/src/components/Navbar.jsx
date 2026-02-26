import React, { useState } from 'react'; 
import '../css/Navbar.css';
import { IoCartOutline, IoSearch } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  return (
    <div className="navbar">
      <div className="logo">
        <Link to='/'>ShopEase</Link>
      </div>

      <div className="links">
        <Link to="/shop">Shop</Link>
        <Link to="/on-sale">On sale</Link>
        <Link to="/new-arrivals">New Arrivals</Link>
        <Link to="/brands">Brands</Link>
      </div>

      <div className="searchBox">
        <IoSearch size={20}/>
        <input type="text" placeholder='Search for products...'/>
      </div>

      <div className="cartAndProfile">
        <Link to="/cart">
          <IoCartOutline size={22} className="cart-icon" />
        </Link>

        <div className="profileHover" onClick={toggleMenu}>
          <CgProfile size={22} className='profile-icon'/> 
          
          <div className={`profileHoverContent ${isActive ? 'active' : ''}`}>   
              <Link to='/profile'>My Profile</Link>
              <Link to='/orders'>My Orders</Link>
              <Link to='/wishlist'>My Wishlist</Link>
              <Link to='/login' className="login-btn">Login</Link>
          </div>  
        </div>
      </div>
    </div>
  );
}

export default Navbar;