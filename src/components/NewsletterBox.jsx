import React from 'react'
import '../components/NewsletterBox.css';
const NewsletterBox = () => {
    const onSubmitHandler = (e) => {
        e.preventDefault();
        // submit logic later
    };

    return (
        <div className="newsletter-wrapper">
            <p className="newsletter-title">Subscribe now & get 20% off</p>

            <p className="newsletter-text">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>

            <form onSubmit={onSubmitHandler} className="newsletter-form">
                <input
                    className="newsletter-input"
                    type="email"
                    placeholder="Enter your email"
                    required
                />

                <button type="submit" className="newsletter-button">
                    SUBSCRIBE
                </button>
            </form>
        </div>

    )
}

export default NewsletterBox
