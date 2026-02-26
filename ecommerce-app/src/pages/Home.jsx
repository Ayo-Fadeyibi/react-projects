import React from 'react';
import Navbar from '../components/Navbar';
import '../css/Home.css';
import { Outlet } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet/>
      </main>
    </div>
  )
}

export default Home