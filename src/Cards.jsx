import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import "./app.css";
const Cards = () => {
  return (
    <div>
      <h3 className="text3">Our Courses</h3>
      <h1 className="text4 ">Explore Our Popular Online Courses</h1>
      <Swiper
      modules={[Navigation, Pagination]}
        slidesPerView={3}
        spaceBetween={10}
        navigation
      pagination={{
        el: ".custom-pagination",
        clickable: true,
        renderBullet: function (index, className) {
          if (index < 2) {
            return `<span class="${className}"></span>`;
          }
          return "";
        },
      }}
        loop={true}
        autoplay={{
        delay: 2000, // time between slides (in ms)
        disableOnInteraction: false, // keeps autoplay even after user interaction
      }}
        className="maincard" 
        breakpoints={{
  0: { slidesPerView: 1 },
  768: { slidesPerView: 2 },
  1024: { slidesPerView: 3 },
}}
>
       <SwiperSlide>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-display"></i>
            <h2 className="text-card">
              Introducing to Programming with WordPress
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
       </SwiperSlide>
       <SwiperSlide>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-display"></i>
            <h2 className="text-card">
              Enhancing Adobe Photoshop CC 2020 Skills
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
       </SwiperSlide>
       <SwiperSlide>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-palette"></i>
            <h2 className="text-card">
              Introducing to Programming with WordPress
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
       </SwiperSlide>
       <SwiperSlide>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-display"></i>
            <h2 className="text-card">
              Introducing to Programming with WordPress
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
       </SwiperSlide>
       <SwiperSlide>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-display"></i>
            <h2 className="text-card">
              Enhancing Adobe Photoshop CC 2020 Skills
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
       </SwiperSlide>
       <SwiperSlide>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-palette"></i>
            <h2 className="text-card">
              Introducing to Programming with WordPress
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
       </SwiperSlide>
      </Swiper>
        {/* 
      <div className="maincard">
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-display"></i>
            <h2 className="text-card">
              Introducing to Programming with WordPress
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-display"></i>
            <h2 className="text-card">
              Enhancing Adobe Photoshop CC 2020 Skills
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
        <div className="card1">
          <div className="incard">
            <i class="iconcard fa-solid fa-palette"></i>
            <h2 className="text-card">
              Introducing to Programming with WordPress
            </h2>
          </div>
          <div className="aalu-rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <span>(5.0)</span>
          </div>
          <p className="aalu-author">
            <i className="fa-solid fa-circle-user"></i>by Jadden Smith
          </p>
          <p className="aalu-lectures">50 lectures (190 hrs)</p>
          <p className="aalu-price">$100 All Course / $15 per month</p>
          <button className="aalu-btn">ENROLL NOW!</button>
        </div>
      </div>
      */}
    </div>
  );
};

export default Cards;
