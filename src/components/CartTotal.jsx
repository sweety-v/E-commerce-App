import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import './CartTotal.css'

const CartTotal = () => {
    const { currency, delivery_fee, getCartAmount } = useContext(ShopContext)

    const subtotal = getCartAmount()
    const total = subtotal === 0 ? 0 : subtotal + delivery_fee

    return (
        <div className="cart-total">
            <div className="cart-total-title">
                <Title text1="CART" text2="TOTALS" />
            </div>

            <div className="cart-total-details">
                <div className="row">
                    <p>Subtotal</p>
                    <p>{currency} {subtotal}.00</p>
                </div>

                <hr />

                <div className="row">
                    <p>Shipping Fee</p>
                    <p>{currency} {delivery_fee}.00</p>
                </div>

                <hr />

                <div className="row total">
                    <p>Total</p>
                    <p>{currency} {total}.00</p>
                </div>
            </div>
        </div>
    )
}

export default CartTotal
