import React, { useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './SearchBar.css'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets/assets'

const SearchBar = () => {

    const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext)
    const [visible, setVisible] = useState(false)
    const location = useLocation()

    useEffect(() => {
        if (location.pathname.includes('collection')) {
            setVisible(true)
        } else {
            setVisible(false)
        }
    }, [location])

    if (!showSearch || !visible) return null

    return (
        <div className="searchbar-container">

            <div className="search-input-box">
                <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />
                <img
                    src={assets.search_icon}
                    className="search-icon"
                    alt="search"
                />
            </div>

            <img
                src={assets.cross_icon}
                className="close-icon"
                alt="close"
                onClick={() => setShowSearch(false)}
            />

        </div>
    )
}

export default SearchBar
