import React from "react";
import useAnimateOnScroll from "../Hooks/useAnimateOnScroll";

const WhyChooseUsSection = () => {
    useAnimateOnScroll();

    return(
        <>
            <div className="section spacious-bottom">
                <div className="hero-container">
                    <div className="d-flex flex-column flex-lg-row gap-4">
                        <div className="whychooseus-image">
                            <div className="image-container">
                                <img src="./assets/images/about-1.jpg" alt="Why Choose Us" className="img-fluid animate-box animated animate__animated" data-animate="animate__fadeInLeft" />
                            </div>
                            <div className="client-rating-card animate-box animated animate__animated" data-animate="animate__zoomIn">
                                <div className="client-rating-card-content">
                                    <span>4.9</span>
                                    <div className="stars">
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star"></i>
                                        <i className="fa-solid fa-star-half-stroke"></i>
                                    </div>
                                    <h5 className="secondary-accent">Müştəri Məmnuniyyəti</h5>
                                    <p>Müştərilərimiz ERP və xüsusi proqram həllərimizin keyfiyyətini və dayanıqlığını yüksək qiymətləndirir.
</p>
                                </div>
                            </div>
                        </div>
                        <div className="whychooseus-details">
                            <div className="sub-heading">
                                <i className="fa-solid fa-circle-notch"></i>
                                <h6 className="font-family-1 accent-color">Niyə biz?</h6>
                            </div>
                            <h2 className="animate-box animated animate__animated" data-animate="animate__fadeInUp">Biznesiniz üçün Etibarlı Texnologiya Tərəfdaşı</h2>
                            <p>Müasir texnologiyalar və dərin sənaye təcrübəsi ilə müəssisələrə
  çevik, təhlükəsiz və genişlənə bilən həllər təqdim edirik.</p>
                            <div className="d-flex flex-column gspace-2">
                                <div className="whychooseus-box animate-box animated-fast animate__animated" data-animate="animate__fadeInRight">
                                    <div className="icon-circle">
                                        <i className="fa-solid fa-globe"></i>
                                    </div>
                                    <div className="d-flex flex-column gspace-2">
                                        <h4 className="secondary-accent">Güclü Texniki Təcrübə</h4>
                                        <p>ERP, HRM, CRM və xüsusi proqram təminatı sahəsində real layihə təcrübəsinə malik komandamız var.</p>
                                    </div>
                                </div>
                                <div className="whychooseus-box animate-box animated animate__animated" data-animate="animate__fadeInRight">
                                    <div className="icon-circle">
                                        <i className="fa-solid fa-lightbulb"></i>
                                    </div>
                                    <div className="d-flex flex-column gspace-2">
                                        <h4 className="secondary-accent">İnnovativ Yanaşma</h4>
                                        <p>Müasir texnologiyalardan istifadə edərək dəyişən biznes ehtiyaclarına tez uyğunlaşan həllər hazırlayırıq.</p>
                                    </div>
                                </div>
                                <div className="whychooseus-box animate-box animated animate__animated" data-animate="animate__fadeInRight">
                                    <div className="icon-circle">
                                        <i className="fa-solid fa-briefcase"></i>
                                    </div>
                                    <div className="d-flex flex-column gspace-2">
                                        <h4 className="secondary-accent">Tam İnteqrasiya Olunmuş Sistemlər</h4>
                                        <p> ERP, HRM, maliyyə və digər modulları bir platformada birləşdirən kompleks sistemlər təqdim edirik.</p>
                                    </div>
                                </div>
                                <div className="whychooseus-box animate-box animated-slow animate__animated" data-animate="animate__fadeInRight">
                                    <div className="icon-circle">
                                        <i className="fa-solid fa-user-tie"></i>
                                    </div>
                                    <div className="d-flex flex-column gspace-2">
                                        <h4 className="secondary-accent">Davamlı Texniki Dəstək</h4>
                                        <p> Sistemlərin stabil işləməsi üçün 7/24 texniki dəstək və davamlı inkişaf xidmətləri göstəririk.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default WhyChooseUsSection;