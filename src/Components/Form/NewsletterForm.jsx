import React, { useState } from "react";

const NewsletterForm = () => {
    const [email, setEmail] = useState("");
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess(false);
        setError(false);

        if (validateEmail(email)) {
            setSuccess(true);
            setError(false);
        } else {
            setSuccess(false);
            setError(true);
        }

        setTimeout(() => {
            setSuccess(false);
            setError(false);
        }, 3000);
    };

    return (
        <div className="newsletter-bg">
            <div className="card newsletter-card">
                <h2 className="secondary-accent">Yeniliklərdən Xəbərdar Olun</h2>
                <p className="secondary-accent">
                    ERP, HRM və proqram həllərimizlə bağlı yenilikləri, məhsul
  yeniləmələrini və texnoloji məsləhətləri birbaşa emailinizə göndəririk.
                </p>

                {success && (
                    <div id="newsletter-success" className="alert success">
                        <span className="check-icon">
                            <i className="fa-solid fa-2xl fa-check"></i>
                        </span>
                        <p className="accent-color-3 text-center">
                            Abunəliyiniz uğurla təsdiqləndi. Təşəkkür edirik!

                        </p>
                    </div>
                )}

                {error && (
                    <div id="newsletter-error" className="alert error">
                        <span className="cross-icon">
                            <i className="fa-solid fa-2xl fa-xmark"></i>
                        </span>
                        <p className="accent-color-3 text-center">
                            Xəta baş verdi. Zəhmət olmasa bir az sonra yenidən cəhd edin.
                        </p>
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    id="newsletterForm"
                    className="form gspace-2 needs-validation"
                    noValidate
                >
                    <div className="d-flex flex-column flex-md-row w-100 gspace-2">
                        <div className="d-flex w-100 flex-column gspace-2">
                            <input
                                type="email"
                                name="newsletter-email"
                                id="newsletter-email"
                                placeholder="E-poçt adresinizi ünvanınızı daxil edin"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            {error && (
                                <p className="error-text">Message is required</p>
                            )}
                        </div>
                        <button className="btn btn-red-accent" type="submit">Abunə ol</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default NewsletterForm;