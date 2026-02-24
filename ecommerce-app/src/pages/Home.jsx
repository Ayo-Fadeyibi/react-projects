import React from 'react'
import Navbar from '../components/Navbar'
import '../css/Home.css'

const Home = () => {
  return (
    <div>
      <Navbar />
      <section className='landingPage'>
        <div className="landingPageText">
          <p className='textChild1'>FIND CLOTHES THAT MATCHES YOUR STYLE.</p>
          <p>Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.</p>
          <button>Shop Now</button>
          <div className="text">
            <div className="text1">
                <p>200+ </p>
                <p>International Brands</p>
            </div>
            <div className="text2">
                <p>2000+ </p>
                <p>High Quality Products</p>
            </div>
            <div className="text3">
                <p>30,000+ </p>
                <p>Happy Customers</p>
            </div>
          </div>
        </div>
        <div className="image">
            <img src="https://image2url.com/r2/default/images/1771963161144-1431d264-f63f-4a62-9881-f1463ed59b3c.png" alt="" />
        </div>
      </section>
    </div>
  )
}

export default Home