import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import './Orders.css'

const Orders = () => {
    const { products, currency } = useContext(ShopContext)

    return (
        <div className="orders-container">
            <div className="orders-title">
                <Title text1="MY" text2="ORDERS" />
            </div>

            <div className="orders-list">
                {products.slice(1, 4).map((item, index) => (
                    <div key={index} className="order-card">
                        <div className="order-left">
                            <img src={item.image[0]} alt={item.name} />

                            <div className="order-details">
                                <p className="product-name">{item.name}</p>

                                <div className="order-meta">
                                    <p>{currency}{item.price}</p>
                                    <p>Quantity: 1</p>
                                    <p>Size: M</p>
                                </div>

                                <p className="order-date">
                                    Date: <span>25 Jul, 2024</span>
                                </p>
                            </div>
                        </div>

                        <div className="order-right">
                            <div className="order-status">
                                <span className="status-dot"></span>
                                <p>Ready to ship</p>
                            </div>

                            <button className="track-btn">TRACK ORDER</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Orders
