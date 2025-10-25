import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
            {/* <img src={assets.logo} alt="" /> */}
            <h1>ZOMATO</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                Et voluptas dolor dignissimos maxime eos sed officiis autem ratione numquam. 
                Illo quas et animi veniam deleniti maxime consequuntur, quia perferendis molestiae.
                ipsam delectus rerum nobis consequuntur animi aliquid fugit fuga tempore perspiciatis aliquam.</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
        <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
        </ul>  
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+91 123-456-789</li>
                <li>abctomato@gmail.com</li>
            </ul>
        </div>        
      </div>
      <hr/>
      <p className="footer-copyright">Copyright 2024 c Tomato.com - All Right Reserved</p>
    </div>
  );
};

export default Footer;
