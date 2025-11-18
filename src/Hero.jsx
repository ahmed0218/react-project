import React from "react";
import "./app.css";
const Hero = (props) => {
  return (
    <div className="hero">
      <div className="bg-image2">
        <img
          className="PagalImage"
          src="/aalu.png"
          alt="Pagal"
          style={{ height: "600px", width: "620px" }}
        />
      </div>
      <div className="cards">
        <div className="texts">
          <h3 className="hero-h3">LEARN ANYTHING</h3>
          <h1 className="hero-h1">
            Benefits About Online Learning <br /> Expertise
          </h1>
        </div>
      </div>
      <div className="herocardsmain">
        <div className="herocards">
          <i class="icon fa-solid fa-laptop"></i>
          <h3 className="texth3">Online Courses</h3>
          <p className="textp">
            Far far away, behind the word mountains, far from the countries
            Vokalia and <br /> Consonantia, there live the blind texts.
          </p>
        </div>
        <div className="herocards">
          <i class="icon fa-regular fa-file-lines"></i>
          <h3 className="texth3">Earn A Certificates</h3>
          <p className="textp">
            Far far away, behind the word mountains, far from the countries
            Vokalia and <br /> Consonantia, there live the blind texts.
          </p>
        </div>
        <div className="herocards">
          <i class="icon fa-solid fa-user-tie"></i>
          <h3 className="texth3">Learn with Expert</h3>
          <p className="textp">
            Far far away, behind the word mountains, far from the countries
            Vokalia and <br /> Consonantia, there live the blind texts.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
