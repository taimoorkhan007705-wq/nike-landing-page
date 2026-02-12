import React from "react";
import shoeimg from "../images/shoe_image.png";
import shopImg from "../images/shops.png";

const Hero = () => {
  return (
    <main className="hero_section">
      

      <div className="hero_content">
        <h1>YOUR FEET DESERVE THE BEST</h1>

        <p>
          YOUR FEET DESERVE THE BEST AND WE ARE HERE TO HELP YOU <br />
          Find the perfect pair of shoes that combine style, comfort, and durability. <br />
          Explore our wide selection and step into a world of fashion and comfort today!
        </p>

        <div className="hero_buttons">
          <button className="btn hero1_button">Shop Now</button>
          <button className="btn hero_button">Category</button>
        </div>

        <div className="shopping">
          <p>Also available on</p>
          <div className="shop">
            <img src={shopImg} alt="shops" />
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero_image">
        <img src={shoeimg} alt="Shoe" />
      </div>

    </main>
  );
};

export default Hero;
