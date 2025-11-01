import React from "react";
import "./Home.css";
import Product from "./Product";

function Home() {
  return (
    <div>
      <div className="home">
        <div className="home_container">
          <img
            src="/images/695.jpg"
            alt="homepageImage"
            className="home_image"
          />
          <div className="home_row">
            <Product
              id="4903858"
              title="Benett Mystic 15.6 inch Laptop shoulder Messenger Sling office Bag"
              image="/images/BlackBag.jpg"
              price={100.0}
              rating={3}
            />
            <Product
              id="4903850"
              title="900W Countertop Microwave Oven in White.Compact 0.9 cu. ft. Digital Microwave"
              image="/images/microwave.jpg"
              price={239.0}
              rating={4}
            />
          </div>
          <div className="home_row">
            <Product
              id="4903094"
              title="Echo Dot(5th Gen) Smart Speaker with Bigger sound,Motion Detection"
              image="/images/smart-speaker.jpg"
              price={299.0}
              rating={4}
            />
            <Product
              id="4903874"
              title="Z10 lite 5G(titanium Blue) 4GB RAM,128GB Storage 6000mAh Battery"
              image="/images/smartphone.jpg"
              price={500.0}
              rating={5}
            />
            <Product
              id="4903868"
              title="vw 32 inches Frameless Series HD Ready Android Smart LED Tv"
              image="/images/tv.jpg"
              price={399.0}
              rating={3}
            />
          </div>
          <div className="home_row">
            <Product
              id="4903467"
              title="GO Made in India Newly Launched Q Over Ear Bluetooth Headphones with 70H playtime"
              image="/images/headphones.jpg"
              price={150.0}
              rating={2}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
