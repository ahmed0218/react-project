import React, { useEffect } from "react";

import "@fortawesome/fontawesome-free/css/all.min.css";
import "./App.css";
import Header from "./Header";
import Hero from "./Hero";
import Herodown from "./Herodown";
import Cards from "./Cards";
import Icons from "./Icons";
import Bottom from "./Bottom";
import Footer from "./Footer";

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const handleScroll = () => {
      revealElements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {
          el.classList.add("active");
        } else {
          el.classList.remove("active");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <Header />
      <div className="reveal">
      <Hero />
      </div>
      <div className="reveal">
      <Herodown />
      </div>
      <div className="reveal">
      <Cards />
      </div>
      <div className="icons-container reveal">
        <Icons
          icon="fa-solid fa-desktop"
          title="UI/UX Design Courses"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Art & Design"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Computer Science"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="History & Archeologic"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Software Engineering"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Information Software"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Health & Fitness"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Marketing"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Graphic Design"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Music"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Business Administration"
          description="10 Courses"
        />
        <Icons
          icon="fa-solid fa-desktop"
          title="Web Management"
          description="10 Courses"
        />
      </div>
      <div className="reveal">
      <Bottom />
      </div>
      <div className="reveal">
      <Footer/>
      </div>
    </>
  );
}

export default App;
