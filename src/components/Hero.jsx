import React from 'react'
import '../components/Hero.css';
import { assets } from '../assets/assets/assets';
const Hero = () => {
    return (
        <div className="hero-container">
            {/* Hero left side */}
            <div className="hero-left">
                <div className="hero-text">
                    <div className="hero-bestsellers">
                        <p className="line-small"></p>
                        <p className="bestsellers-text">OUR BESTSELLERS</p>
                    </div>
                    <h1 className="hero-title prata-regular">Latest Arrivals</h1>
                    <div className="hero-shop">
                        <p className="shop-text">SHOP NOW</p>
                        <p className="line-small"></p>
                    </div>
                </div>
            </div>
            {/*Hero right side*/}
            <img className="hero-image" src={assets.hero_img} alt='' />

        </div>
    )
}

export default Hero
