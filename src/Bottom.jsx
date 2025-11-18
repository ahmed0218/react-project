import React from "react";
import "./App.css";
const Bottom = () => {
  return (
    <div>
      <h3 className="text3">Testimonial</h3>
      <h1 className="text4 ">Our Successful Students</h1>
      <div className="main3">
        <div className="cards6">
          <img className="persona" src="/person_1.jpg.webp" alt="" />
          <div className="haha">
            <p className="font1">Roger Scott</p>
            <p className="font2">MARKETING MANAGER</p>
          </div>
          <p style={{ marginTop: "30px" }}>
            <small>
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts.
            </small>
          </p>
        </div>
        <div className="cards61">
          <img className="persona" src="/person_2.jpg.webp" alt="" />
          <div className="haha">
            <p className="font1">Roger Scott</p>
            <p className="font2" style={{ color: "white" }}>
              MARKETING MANAGER
            </p>
          </div>
          <p style={{ marginTop: "30px" }}>
            <small>
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts.
            </small>
          </p>
        </div>
           
        <div className="cards6">
          <img className="persona" src="/person_3.jpg.webp" alt="" />
          <div className="haha">
            <p className="font1">Roger Scott</p>
            <p className="font2">MARKETING MANAGER</p>
          </div>
          <p style={{ marginTop: "30px" }}>
            <small>
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts.
            </small>
          </p>
        </div>
      </div>
      <div className="nav">
        <span className="carousel_button"></span>
          <span className="carousel_button"></span>
          </div>
          
      <h3 className="text3">Our Blog</h3>
      <h1 className="text4 ">Recent From Blogs</h1>
      <div className="postponed">
        <div className="first">
          <img className="image-post" src="hello.webp" alt="" />
          <p className="p-recent">
             <i className="fa-regular fa-user"></i>ADMIN
            <i className="fa-regular fa-calendar"></i>Jan.18, 2021
            <i className="fa-regular fa-comment"></i>2 COMMENTS
          </p>
          <p className="p2-recent">Build your Dream Software & Engineering Career</p>
          <p className="p3-recent"><small>A small river named Duden flows by their place and supplies it with the necessary regelialia.</small></p>
        </div>
        <div className="first">
          <img className="image-post" src="hi.webp"/>
          <p className="p-recent">
             <i className="fa-regular fa-user"></i>ADMIN
            <i className="fa-regular fa-calendar"></i>Jan.18, 2021
            <i className="fa-regular fa-comment"></i>2 COMMENTS
          </p>
          <p className="p2-recent">Build your Dream Software & Engineering Career</p>
          <p className="p3-recent"><small>A small river named Duden flows by their place and supplies it with the necessary regelialia.</small></p>
        </div>
        <div className="first">
          <img className="image-post" src="hemlo.webp" />
          <p className="p-recent">
             <i className="fa-regular fa-user"></i>ADMIN
            <i className="fa-regular fa-calendar"></i>Jan.18, 2021
            <i className="fa-regular fa-comment"></i>2 COMMENTS
          </p>
          <p className="p2-recent">Build your Dream Software & Engineering Career</p>
          <p className="p3-recent"><small>A small river named Duden flows by their place and supplies it with the necessary regelialia.</small></p>
        </div>
       
      </div>
      <br /><br /><br />
      <h3 className="text3">Our Pricing</h3>
      <h1 className="text4 ">Pricing & Packages</h1>
      <br /><br />
      <div className="cardsfoot">
        <div className="cardfoot1">
          <h4 className="text-basic">BASIC PLAN</h4>
          <h1 className="dollar">49$</h1>
          <p className="plain">
            Far far away, behind the word mountains, far from the <br />{" "}
            countries Vokalia and <br /> Consonantia, there live the blind
            texts.
          </p>
          <button className="aalu-btn1">GET STARTED</button>
        </div>
        <div className="cardfoot1">
          <h4 className="text-basic">BEGINNER PLAN</h4>
          <h1 className="dollar">99$</h1>
          <p className="plain">
            Far far away, behind the word mountains, far from the <br />{" "}
            countries Vokalia and <br /> Consonantia, there live the blind
            texts.
          </p>
          <button className="aalu-btn1">GET STARTED</button>
        </div>
        <div className="cardfoot1">
          <h4 className="text-basic">PREMIUM PLAN</h4>
          <h1 className="dollar">149$</h1>
          <p className="plain">
            Far far away, behind the word mountains, far from the <br />{" "}
            countries Vokalia and <br /> Consonantia, there live the blind
            texts.
          </p>
          <button className="aalu-btn1">GET STARTED</button>
        </div>
        <div className="cardfoot1">
          <h4 className="text-basic">ULTIMATE PLAN</h4>
          <h1 className="dollar">199$</h1>
          <p className="plain">
            Far far away, behind the word mountains, far from the <br />{" "}
            countries Vokalia and <br /> Consonantia, there live the blind
            texts.
          </p>
          <button className="aalu-btn1">GET STARTED</button>
        </div>
      </div>
      <div className="newsletter">
        <div className="newsletter-text">
          <h2>Newsletter - Stay tune and get the latest update</h2>
          <p>Far far away, behind the word mountains</p>
        </div>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter Your Email" required />
          <button type="submit">
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Bottom;
