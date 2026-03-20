import React from 'react'

const LandingPage = () => {
  return (
    <div>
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
      <section className="logos">
        <img src="https://image2url.com/r2/default/images/1772075026688-32b1f2f1-a66c-4543-a46a-89ba2c2f1424.jpg" alt="Versace" />
        <img src="https://image2url.com/r2/default/images/1772074662707-36f474f7-5bda-4d4e-9913-b10a3373d6be.webp" alt="" />
        <img src="https://image2url.com/r2/default/images/1772074731999-b031ddff-5c8f-4449-b4c0-afdddc7ac2a7.jpg" alt="" />
        <img src="https://image2url.com/r2/default/images/1772074772132-2b2929f7-0570-40d6-8cb3-a0d5789b525a.webp" alt="" />
        <img src="https://image2url.com/r2/default/images/1772074821844-882a96b6-4c8d-4dc1-9cf8-62d7360ca3bc.jpg" alt="" />
      </section>
      <section className="newArrivals">
        <h2>New Arrivals</h2>
      </section>
    </div>
  )
}

export default LandingPage