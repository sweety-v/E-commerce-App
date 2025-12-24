import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets/assets'
import './Cart.css'

const Cart = () => {
    const { products, currency, cartItems, updateQuantity } =
        useContext(ShopContext)

    const navigate = useNavigate()
    const [cartData, setCartData] = useState([])

    useEffect(() => {
        const tempData = []

        for (const productId in cartItems) {
            for (const size in cartItems[productId]) {
                if (cartItems[productId][size] > 0) {
                    tempData.push({
                        _id: productId,
                        size: size,
                        quantity: cartItems[productId][size],
                    })
                }
            }
        }

        setCartData(tempData)
    }, [cartItems])

    return (
        <div className="cart-container">
            <div className="cart-title">
                <Title text1="YOUR" text2="CART" />
            </div>

            <div className="cart-list">
                {cartData.map((item, index) => {
                    const productData = products.find(
                        (product) => product._id === item._id
                    )

                    if (!productData) return null

                    return (
                        <div key={index} className="cart-item">
                            <div className="cart-product">
                                <img src={productData.image[0]} alt="" />
                                <div>
                                    <p className="product-name">{productData.name}</p>
                                    <div className="product-meta">
                                        <p>{currency}{productData.price}</p>
                                        <span>{item.size}</span>
                                    </div>
                                </div>
                            </div>

                            <input
                                type="number"
                                min="1"
                                defaultValue={item.quantity}
                                onChange={(e) =>
                                    updateQuantity(
                                        item._id,
                                        item.size,
                                        Number(e.target.value)
                                    )
                                }
                            />

                            <img
                                src={assets.bin_icon}
                                className="delete-icon"
                                alt=""
                                onClick={() =>
                                    updateQuantity(item._id, item.size, 0)
                                }
                            />
                        </div>
                    )
                })}
            </div>

            <div className="cart-footer">
                <div className="cart-total-box">
                    <CartTotal />
                    <button onClick={() => navigate('/place-order')}>
                        PROCEED TO PAY
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Cart
