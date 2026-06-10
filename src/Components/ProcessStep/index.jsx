import React from "react";
import useAnimateOnScroll from "../Hooks/useAnimateOnScroll";

const ProcessSection = () => {
    useAnimateOnScroll();
    return(
        <>
            <div className="section spacious-top">
                <div className="hero-container">
                    <div className="d-flex flex-column gspace-2">
                        <div className="sub-heading justify-content-center">
                            <i className="fa-solid fa-circle-notch"></i>
                            <h6 className="font-family-1 accent-color">İş prosesimiz</h6>
                        </div>
                        <h2 className="text-center animate-box animated animate__animated" data-animate="animate__fadeInUp">İdeadan Hazır Həllə Aparan Yol</h2>

                        <div className="row row-cols-md-3 row-cols-1 grid-spacer-2">
                            <div className="col">
                                <div className="d-flex flex-column gspace-1">
                                    <div className="process-header">
                                        <span className="process-number">01</span>
                                    </div>
                                    
                                    <div className="card card-process animate-box animated animate__animated" data-animate="animate__fadeInUp">
                                        <i className="fa-solid fa-people-arrows"></i>
                                        <h3 className="secondary-accent">Tələblərin Analizi</h3>
                                        <p>Müştərinin ehtiyaclarını təhlil edir,
  layihənin məqsəd və tələblərini müəyyənləşdiririk.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col">
                                <div className="d-flex flex-column gspace-1">
                                    <div className="process-header">
                                        <span className="process-number">02</span>
                                    </div>
                                    
                                    <div className="card card-process animate-box animated animate__animated" data-animate="animate__fadeInUp">
                                        <i className="fa-solid fa-file-invoice"></i>
                                        <h3 className="secondary-accent">Həllin Dizaynı</h3>
                                        <p>Sistem arxitekturasını, istifadəçi axınlarını və texniki
  həlləri planlaşdıraraq layihənin əsasını qururuq.
</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col">
                                <div className="d-flex flex-column gspace-1">
                                    <div className="process-header">
                                        <span className="process-number">03</span>
                                    </div>
                                    
                                    <div className="card card-process animate-box animated animate__animated" data-animate="animate__fadeInUp">
                                        <i className="fa-solid fa-computer"></i>
                                        <h3 className="secondary-accent">İnkişaf və Tətbiq</h3>
                                        <p>Proqram təminatını hazırlayır, test edir və istifadəyə verərək
  davamlı texniki dəstək göstəririk.
</p>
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

export default ProcessSection;