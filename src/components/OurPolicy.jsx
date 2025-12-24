import React from 'react'
import '../components/OurPolicy.css';
import { assets } from '../assets/assets/assets'
const OurPolicy = () => {
    return (
        <div className="policy-wrapper">
            <div className="policy-item">
                <img src={assets.exchange_icon} className="policy-icon" alt="" />
                <p className="policy-title">Easy Exchange Policy</p>
                <p className="policy-text">We offer hassle free exchange policy</p>
            </div>

            <div className="policy-item">
                <img src={assets.quality_icon} className="policy-icon" alt="" />
                <p className="policy-title">7 Days Return Policy</p>
                <p className="policy-text">we provide 7 days free return policy</p>
            </div>

            <div className="policy-item">
                <img src={assets.support_img} className="policy-icon" alt="" />
                <p className="policy-title">Best customer support</p>
                <p className="policy-text">we provide 24/7 customer support</p>
            </div>
        </div>

    )
}

export default OurPolicy
