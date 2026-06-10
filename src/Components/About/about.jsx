import React from "react";
import useAnimateOnScroll from "../Hooks/useAnimateOnScroll";

const AboutSection = () => {
  useAnimateOnScroll();
  return (
    <>
      <div className="section">
        <div className="hero-container">
          <div className="d-flex flex-column gspace-2">
            <div className="d-flex flex-column flex-md-row h-100 gspace-2">
              <div className="about-details">
                <div className="sub-heading">
                  <i className="fa-solid fa-circle-notch"></i>
                  <h6 className="font-family-1 accent-color">Haqqımızda</h6>
                </div>
                <h2
                  className="animate-box animated animate__animated"
                  data-animate="animate__fadeInUp"
                >
                  İdeaları real və uğurlu məhsullara çeviririk
                </h2>
                <p>
                  Biz yalnız kod yazmırıq — biznes problemlərini həll edirik.
                  Məqsədimiz funksional, sürətli və istifadəçi yönümlü rəqəmsal
                  məhsullar yaradaraq müştərilərimizin böyüməsinə dəstək
                  olmaqdır.
                </p>
                <div>
                  <a href="/about" className="btn btn-accent">
                    Daha ətraflı
                  </a>
                </div>
              </div>
              <div className="about-image-wrapper">
                <div className="image-container">
                  <img
                    src="/assets/images/about-1.jpg"
                    alt="About Image"
                    className="img-fluid animate-box animated animate__animated"
                    data-animate="animate__fadeInRight"
                  />
                </div>
                <div
                  className="card about-traffic-card animate-box animated animate__animated"
                  data-animate="animate__zoomIn"
                >
                  <div className="d-flex flex-column gspace-2 align-self-center text-center">
                    <i className="fa-solid fa-2x fa-chart-simple"></i>
                    <p className="secondary-accent mb-0">
                      Tamamlanmış Layihələr
                    </p>
                    <h2 className="secondary-accent">10+</h2>
                  </div>
                  <div className="d-flex justify-content-center accent-color">
                    <i className="fa-solid fa-arrow-trend-up"></i>
                    <p className="description">+70%</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-spacer"></div>
            <div className="row row-cols-md-3 row-cols-1 grid-spacer-2">
              <div className="col">
                <div
                  className="card card-about animate-box animated-fast animate__animated"
                  data-animate="animate__fadeInUp"
                >
                  <div className="d-flex flex-column flex-lg-row gspace-2">
                    <div className="icon-circle align-self-lg-center align-self-start">
                      <i className="fa-solid fa-lightbulb"></i>
                    </div>
                    <div className="d-flex flex-column gspace-2">
                      <h3 className="secondary-accent">Fəlsəfəmiz</h3>
                      <p className="secondary-accent">
                        İnnovasiya və etibarlılıq fəaliyyətimizin əsasını təşkil
                        edir. Müştərilərimiz üçün uzunmüddətli dəyər yaratmağa
                        çalışırıq.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col">
                <div
                  className="card card-about animate-box animated animate__animated"
                  data-animate="animate__fadeInUp"
                >
                  <h3 className="secondary-accent">Vizyonumuz</h3>
                  <p className="secondary-accent">
                    Bizneslərin idarəetmə və əməliyyat proseslərini daha ağıllı
                    və səmərəli edən həllərlə rəqəmsal gələcəyin formalaşmasına
                    töhfə vermək. Texnologiya sahəsində etibarlı liderlərdən
                    biri olmaq.{" "}
                  </p>
                </div>
              </div>
              <div className="col">
                <div
                  className="card card-about animate-box animated-slow animate__animated"
                  data-animate="animate__fadeInUp"
                >
                  <h3 className="secondary-accent">Missiyamız</h3>
                  <p className="secondary-accent">
                    Müasir texnologiyalardan istifadə edərək şirkətlərin
                    əməliyyatlarını optimallaşdıran, məhsuldarlığı artıran və
                    böyümələrini dəstəkləyən innovativ proqram həlləri təqdim
                    etmək.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutSection;
