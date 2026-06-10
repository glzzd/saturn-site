import React from "react";
import useAnimateOnScroll from "../Hooks/useAnimateOnScroll";

const CtaSection =() => {
    useAnimateOnScroll();
    
    return(
        <>
           <div className="section py-0 animate-box animated animate__animated" data-animate="animate__zoomIn">
    <div className="hero-container">
        <div className="cta-banner">
            <div className="cta-content">
                <div className="cta-container">

                    <h2 className="secondary-accent">
                        Biznesinizi Rəqəmsal Gələcəyə Daşıyın
                    </h2>

                    <p>
                        ERP, HRM və xüsusi proqram həllərimizlə biznes proseslərinizi avtomatlaşdırın,
                        məhsuldarlığı artırın və idarəetməni daha çevik hala gətirin.
                    </p>

                    <div>
                        <a href="./contact" className="btn btn-secondary-accent">
                            Bizimlə Əlaqə
                        </a>
                    </div>

                </div>
            </div>
        </div>
    </div>
</div>
        </>
    );
}

export default CtaSection;