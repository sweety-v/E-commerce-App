import React from 'react'
import '../components/Footer.css';
import { assets } from '../assets/assets/assets'

const Footer = () => {
    return (
        <div className="footer-wrapper">
            <div className="footer-grid">

                <div className="footer-about">
                    <img src={assets.logo} className="footer-logo" alt="logo" />
                    <p className="footer-text">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                    </p>
                </div>

                <div className="footer-links">
                    <p className="footer-title">COMPANY</p>
                    <ul>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <p className="footer-title">GET IN TOUCH</p>
                    <ul>
                        <li>+1-212-456-7890</li>
                        <li>contact@foreveryou.com</li>
                    </ul>
                </div>

            </div>

            <hr />

            <p className="footer-copy">
                © 2025 ForeverYou. All Rights Reserved.
            </p>
        </div>
    );
};


export default Footer
