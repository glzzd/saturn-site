import React from "react";
import TestimonialCard from "../Card/TestimonialCard";
import { testimonialdata } from "../../Data/Testimonial";

const TestimonialSection = () => {
    return (
        <div className="section">
            <div className="hero-container">
                <div className="row row-cols-lg-2 row-cols-1 grid-spacer-2">
                    <div className="col">
                        <div className="testimonial-details-container">
                            <div className="d-flex flex-column gspace-2">
                                <div className="sub-heading">
                                    <i className="fa-solid fa-circle-notch"></i>
                                    <h6 className="font-family-1 accent-color">Testimonials</h6>
                                </div>
                                <h2 className="animate-box animated animate__animated" data-animate="animate__fadeInUp">
                                    Müştərilərimizin Real Təcrübələri və Uğur Hekayələri
                                </h2>
                                <p>ERP, HRM və xüsusi proqram həllərimiz müxtəlif sahələrdə fəaliyyət göstərən şirkətlər tərəfindən
    gündəlik əməliyyatların optimallaşdırılması və rəqəmsal transformasiya üçün istifadə olunur.
    Müştərilərimizin real nəticələri bizim ən böyük referansımızdır.</p>
                            </div>
                            <div className="testimonial-image-wrapper">
                                <div className="image-container">
                                    <img
                                        src="/assets/images/about-1.jpg"
                                        alt="Testimonial Detail"
                                        className="img-fluid animate-box animated animate__animated" data-animate="animate__fadeInLeft"
                                    />
                                </div>
                                <div className="testimonial-rating animate-box animated animate__animated" data-animate="animate__zoomIn">                  
                                    <span className="rating-count">99%</span>
                                    <h5 className="accent-color">Müştəri Məmnuniyyəti</h5>
                                    <p>
                                       Təqdim etdiyimiz ERP və proqram həlləri yüksək stabil işləmə və istifadə rahatlığı ilə seçilir.

                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col">
                        <div className="d-flex flex-column gspace-2">
                            {testimonialdata.slice(0, 3).map((item) => (
                                <TestimonialCard
                                    key={item.id}
                                    image={item.image}
                                    name={item.name}
                                    designation={item.designation}
                                    content={item.content}
                                    speed={item.speed}
                                    variant="box"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TestimonialSection;