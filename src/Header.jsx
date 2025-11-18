import React from "react";
import "./app.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
const Header = () => {
  return (
    <div className="navbar">
      <div className="display">
        <div className="uppernav">
          <a className="text-h2">
            <h2>ACADEMYA</h2>
          </a>
          <p className="p-1">ONLINE EDUCATION & LEARNING</p>
        </div>
        <div className="secmain">
          <i className="icon-1 fa-regular fa-clock text-white"></i>
        </div>
        <div className="second">
          <p className="p-2">Monday - Friday</p>
          <p className="p-3">8:00AM-8:00PM</p>
        </div>
        <div className="secmain1">
          <i className="icon-2 fa-solid fa-phone"></i>
        </div>
        <div className="second">
          <p className="p-2">Call Us</p>
          <p className="p-3">+2 392 3929 210</p>
        </div>
        <div className="icons">
          <div className="div">
            <a href="#" className="text-light">
              <i className="icons1 fa-brands fa-facebook-f"></i>
            </a>
          </div>
          <div className="div">
            <a href="#" className="text-light">
              <i className="icons1 fa-brands fa-twitter fa-lg"></i>
            </a>
          </div>
          <div className="div">
            <a href="#" className="text-light">
              <i className="icons1 fa-brands fa-instagram fa-lg"></i>
            </a>
          </div>
          <div className="div">
            <a href="#" className="text-light">
              <i className="icons1 fa-solid fa-globe fa-lg"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="navbarreal">
        <a className="home" style={{ color: "#1eb2a6" }}>
          Home
        </a>
        <a className="button1">All Courses</a>
        <a className="button1">About</a>
        <a className="button1">Team</a>
        <a className="button1">Pricing</a>
        <a className="button1">Contact</a>
      </div>
      <div className="ceritficate">
        <a className="button3">Get Certificate</a>
      </div>
      <div className="center">
        <h3 className="heading">Welcome to Academia</h3>
        <h1 className="heading2">
          Best Online Educations <br />
          Expertise
        </h1>
        <p className="p-s">
          {" "}
          Far far away, behind the word mountains, far from the <br />
          countries Vokalia and Consonantia, there live the blind texts.
        </p>
        <div className="diven">
          <button className="b-1">
            <p className="p-b1">GET STARTED NOW →</p>
          </button>
          <button className="b-2">
            <p className="p-b2">VIEW COURSES →</p>
          </button>
        </div>
      </div>
      <div className="bg-image"></div>
    </div>
  );
};

export default Header;
