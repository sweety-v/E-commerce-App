import React, { useState, useContext } from 'react'
import { assets } from '../assets/assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import '../components/Navbars.css'

const Navbar = () => {
    const [visible, setVisible] = useState(false);
    const { setShowSearch, getCartCount } = useContext(ShopContext)


    return (
        <>
            <div className="navbar">

                {/* Logo */}
                <Link to='/'><img src={assets.logo} className="logo" alt="logo" /></Link>

                {/* Desktop Menu */}
                <ul className="menu">

                    <NavLink to="/" className="menu-item">
                        <p>HOME</p>
                        <span className="underline"></span>
                    </NavLink>

                    <NavLink to="/collection" className="menu-item">
                        <p>COLLECTION</p>
                        <span className="underline"></span>
                    </NavLink>

                    <NavLink to="/about" className="menu-item">
                        <p>ABOUT</p>
                        <span className="underline"></span>
                    </NavLink>

                    <NavLink to="/contact" className="menu-item">
                        <p>CONTACT</p>
                        <span className="underline"></span>
                    </NavLink>

                </ul>

                {/* Icons */}
                <div className="icons">

                    <img
                        src={assets.search_icon}
                        className="icon"
                        onClick={() => {
                            setShowSearch(true)
                            navigate('/collection')
                        }}
                        alt="search"
                    />

                    {/* Profile */}
                    <div className="profile">
                        <Link to='/login'><img src={assets.profile_icon} className="icon" alt="profile" /></Link>

                        <div className="dropdown">
                            <div className="dropdown-box">
                                <p>My Profile</p>
                                <p>Orders</p>
                                <p>Logout</p>
                            </div>
                        </div>
                    </div>

                    {/* Cart */}
                    <Link to="/cart" className="cart">
                        <img src={assets.cart_icon} className="icon" alt="cart" />
                        <span className="badge">{getCartCount()}</span>
                    </Link>

                    {/* Mobile Menu */}
                    <img
                        src={assets.menu_icon}
                        className="icon mobile-only"
                        onClick={() => setVisible(true)}
                        alt="menu"
                    />
                </div>
            </div>

            {/* Mobile Sidebar */}
            <div className={`sidebar ${visible ? 'open' : ''}`}>
                <div className="sidebar-content">

                    <div className="back" onClick={() => setVisible(false)}>
                        <img src={assets.dropdown_icon} alt="back" />
                        <p>Back</p>
                    </div>

                    <NavLink onClick={() => setVisible(false)} to="/">HOME</NavLink>
                    <NavLink onClick={() => setVisible(false)} to="/collection">COLLECTION</NavLink>
                    <NavLink onClick={() => setVisible(false)} to="/about">ABOUT</NavLink>
                    <NavLink onClick={() => setVisible(false)} to="/contact">CONTACT</NavLink>


                </div>

            </div>
        </>
    )
}

export default Navbar
