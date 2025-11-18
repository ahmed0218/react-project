import React from "react";
import "./App.css";
const Footer = () => {
  return (
    <div className="footer">
      <div className="about">
        <h1 className="h1-about">Academia</h1>
        <p className="p-about">Online Education & Learning</p>
        <p className="p-about2">
          A small river named Duden flows by <br /> their place and supplies it
          with the <br /> necessary regelialia.
        </p>
        <div className="icon-about">
          <div className="div1">
            <a href="https://www.facebook.com" className="text-light">
              <i className="icons2 fa-brands fa-facebook-f"></i>
            </a>
          </div>
          <div className="div1">
            <a href="https://www.twitter.com" className="text-light">
              <i className="icons2 fa-brands fa-twitter fa-lg"></i>
            </a>
          </div>
          <div className="div1">
            <a href="https://www.instagram.com" className="text-light">
              <i className="icons2 fa-brands fa-instagram fa-lg"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>About Us</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Blog</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Services</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Courses</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Contacts</a></li>
          </ul>
        </div>
      <div className="footer-col1">
          <h3>Quick Links</h3>
          <ul>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Contact Us</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Prices</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Terms & Conditions</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Privacy</a></li>
            <li><i className="arrow fa-solid fa-arrow-right"></i><a>Feedbacks</a></li>
          </ul>
        </div>
         <div className="footer-col2 recent-posts">
          <h3>Recent Posts</h3>
          <div className="post">
            <img src="hello.webp"/>
            <div>
              <p className="p-recent1"><i className="fa-regular fa-calendar"></i> Jan.18, 2021 &nbsp;&nbsp; <i className="fa-regular fa-user"></i> Admin</p>
              <a>Creativity and Inspiration</a>
            </div>
          </div>
          <div className="post">
            <img src="hi.webp"/>
            <div>
              <p className="p-recent1"><i className="fa-regular fa-calendar"></i> Jan.18, 2021 &nbsp;&nbsp; <i className="fa-regular fa-user"></i> Admin</p>
              <a>Creativity and Inspiration</a>
            </div>
          </div>
          <div className="post">
            <img src="huh.webp" />
            <div>
              <p className="p-recent1"><i className="fa-regular fa-calendar"></i> Jan.18, 2021 &nbsp;&nbsp; <i className="fa-regular fa-user"></i> Admin</p>
              <a>Creativity and Inspiration</a>
            </div>
          </div>
        </div>
          <div className="footer-col3 contact-info">
          <h3>Have a Question?</h3>
          <p><i className="fa-solid fa-map-marker-alt"></i> 203 Fake St. Mountain View, San &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Francisco, California, USA</p>
          <p className="p-question"><i className="fa-solid fa-phone"></i> +2 392 3929 210</p>
          <p><i className="fa-solid fa-paper-plane"></i> info@yourdomain.com</p>
        </div>


    </div>
  );
};

export default Footer;
