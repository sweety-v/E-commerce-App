import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import CartTotal from '../components/CartTotal'
import Title from '../components/Title'
import { assets } from '../assets/assets/assets'
import './PlaceOrder.css'

const PlaceOrder = () => {
    const [method, setMethod] = useState('cod')
    const navigate = useNavigate()

    return (
        <div className="placeorder-container">
            {/* LEFT SIDE */}
            <div className="delivery-form">
                <div className="form-title">
                    <Title text1="DELIVERY" text2="INFORMATION" />
                </div>

                <div className="row">
                    <input type="text" placeholder="First name" />
                    <input type="text" placeholder="Last name" />
                </div>

                <input type="email" placeholder="Email Address" />
                <input type="text" placeholder="Street" />

                <div className="row">
                    <input type="text" placeholder="City" />
                    <input type="text" placeholder="State" />
                </div>

                <div className="row">
                    <input type="number" placeholder="Zipcode" />
                    <input type="text" placeholder="Country" />
                </div>

                <input type="number" placeholder="Phone" />
            </div>

            {/* RIGHT SIDE */}
            <div className="order-summary">
                <CartTotal />

                <div className="payment-section">
                    <Title text1="PAYMENT" text2="METHOD" />

                    <div className="payment-methods">
                        <div
                            className="method"
                            onClick={() => setMethod('stripe')}
                        >
                            <span className={method === 'stripe' ? 'active' : ''}></span>
                            <img src={assets.stripe_logo} alt="stripe" />
                        </div>

                        <div
                            className="method"
                            onClick={() => setMethod('razorpay')}
                        >
                            <span className={method === 'razorpay' ? 'active' : ''}></span>
                            <img src={assets.razorpay_logo} alt="razorpay" />
                        </div>

                        <div
                            className="method"
                            onClick={() => setMethod('cod')}
                        >
                            <span className={method === 'cod' ? 'active' : ''}></span>
                            <p>CASH ON DELIVERY</p>
                        </div>
                    </div>

                    <button
                        className="placeorder-btn"
                        onClick={() => navigate('/orders')}
                    >
                        PLACE ORDER
                    </button>
                </div>
            </div>
        </div>
    )
}

export default PlaceOrder
