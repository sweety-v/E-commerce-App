import React from 'react'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsletterBox'
import { assets } from '../assets/assets/assets'
import './About.css'

const About = () => {
    return (
        <div className="about">

            {/* Header */}
            <div className="about-header">
                <Title text1="ABOUT" text2="US" />
            </div>

            {/* About content */}
            <div className="about-content">
                <img src={assets.about_img} alt="About us" className="about-image" />

                <div className="about-text">
                    <p>
                        Forever was born out of a passion for innovation and a desire to
                        revolutionize the way people shop online. Our journey began with a
                        simple idea to provide a platform where customers can easily
                        discover, explore, and purchase products from the comfort of their homes.
                    </p>

                    <p>
                        Since our inception, we have worked tirelessly to curate a diverse
                        selection of high-quality products ranging from fashion and beauty
                        to electronics and home essentials.
                    </p>

                    <b>Our Mission</b>

                    <p>
                        Our mission at Forever is to empower customers with choice,
                        convenience, and confidence by delivering a seamless shopping
                        experience from start to finish.
                    </p>
                </div>
            </div>

            {/* Why choose us */}
            <div className="about-why-title">
                <Title text1="WHY" text2="CHOOSE US" />
            </div>

            <div className="about-features">
                <div className="feature-box">
                    <b>Quality Assurance</b>
                    <p>
                        We meticulously select and vet each product to ensure it meets
                        stringent quality standards.
                    </p>
                </div>

                <div className="feature-box">
                    <b>Convenience</b>
                    <p>
                        With our user-friendly interface and hassle-free ordering process,
                        shopping has never been easier.
                    </p>
                </div>

                <div className="feature-box">
                    <b>Exceptional Customer Service</b>
                    <p>
                        Our dedicated support team ensures your satisfaction at every step.
                    </p>
                </div>
            </div>

            <NewsletterBox />
        </div>
    )
}

export default About
