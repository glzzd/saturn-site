import React from "react";
import { BannerTag } from "../../Data/BannerTag";
import VideoButton from "../Video/VideoButton";
import useAnimateOnScroll from "../Hooks/useAnimateOnScroll";

const BannerHome =() => {
    useAnimateOnScroll();
    return(
        <>
            <div className="section">
                <div className="hero-container">
                    <div className="banner-heading">
                        <h1 className="font-family-1 animate-box animated animate__animated" data-animate="animate__fadeInUp">Rəqəmsal dünyada <span className="accent-color">güclü və effektiv</span> həllər </h1>
                        <div className="banner-client-container">
                            <div className="banner-client-rating">
                                <div>
                                    <img src="/assets/images/dummy-img-400x400.jpg" alt="client-1" className="banner-client-person animate-box animated animate__animated" data-animate="animate__fadeIn"/>
                                    <img src="/assets/images/dummy-img-400x400.jpg" alt="client-2" className="banner-client-person animate-box animated animate__animated" data-animate="animate__fadeIn"/>
                                    <img src="/assets/images/dummy-img-400x400.jpg" alt="client-3" className="banner-client-person animate-box animated animate__animated" data-animate="animate__fadeIn"/>
                                    <img src="/assets/images/dummy-img-400x400.jpg" alt="client-4" className="banner-client-person animate-box animated animate__animated" data-animate="animate__fadeIn"/>
                                </div>
                                <div className="d-flex flex-column gspace-0">
                                    <h3 className="font-family-1 secondary-accent">12+</h3>
                                    <p className="m-0">Tərəfdaş</p>
                                </div>
                            </div>
                            <div className="banner-text-description">
                                <p>Biznesinizin ehtiyaclarına uyğun fərdi rəqəmsal həllər qururuq. Performans, təhlükəsizlik və istifadəçi təcrübəsini ön planda tutaraq sizi rəqiblərdən bir addım öndə saxlayırıq.</p>
                            </div>
                        </div>
                        <div className="banner-home animate-box animated animate__animated" data-animate="animate__fadeIn">
                            <div className="banner-icon-container">
                                {BannerTag.map((tag) => (
                                    <div className="banner-icon" key={tag.id}>
                                        {tag.title}
                                    </div>
                                ))}
                            </div>
                            <div className="d-flex flex-wrap d-flex flex-wrap justify-content-between align-items-end z-2">
                                {/* <div>
                                    <a href="./portfolio" className="btn btn-secondary-accent">Gördüyümüz işlər</a>
                                </div> */}

                                {/* <VideoButton videoUrl="https://www.youtube.com/embed/VhBl3dHT5SY?autoplay=1" /> */}
                            </div>
                        </div>
                        <div className="d-flex flex-column flex-sm-row gap-4 justify-content-between">
                            <div className="social-container">
                                <a href="https://www.facebook.com/share/1BY3WkD3U9/?mibextid=wwXIfr" target="blank" className="social-item primary-accent">
                                    <i className="fa-brands fa-facebook-f"></i>
                                </a>
                                <a href="https://www.instagram.com/saturnlabs.az" target="blank" className="social-item primary-accent">
                                    <i className="fa-brands fa-instagram"></i>
                                </a>
                               
                            </div>
                            <div className="d-flex flex-row flex-wrap gap-4 justify-content-center text-center">
                                <p>Uğurlu Layihələr</p>
                                <p>Peşəkar Mütəxəssislər</p>
                                <p>Optimal Qiymət Siyasəti</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default BannerHome;