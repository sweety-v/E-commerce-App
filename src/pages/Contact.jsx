import React from 'react'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsletterBox'
import { assets } from '../assets/assets/assets'
import './Contact.css'

const Contact = () => {
    return (
        <div className="contact">

            {/* Page title */}
            <div className="contact-header">
                <Title text1="CONTACT" text2="US" />
            </div>

            {/* Contact content */}
            <div className="contact-content">
                <img
                    src={assets.contact_img}
                    alt="Contact"
                    className="contact-image"
                />

                <div className="contact-details">
                    <p className="section-title">Our Store</p>

                    <p className="text">
                        54709 Willms Station <br />
                        Suite 350, Washington, USA
                    </p>

                    <p className="text">
                        Tel: (415) 555-0132 <br />
                        Email: admin@forever.com
                    </p>

                    <p className="section-title">Careers at Forever</p>

                    <p className="text">
                        Learn more about our teams and job openings.
                    </p>

                    <button className="contact-btn">
                        Explore Jobs
                    </button>
                </div>
            </div>

            <NewsletterBox />
        </div>
    )
}

export default Contact
