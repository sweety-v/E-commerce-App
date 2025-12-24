import React, { useContext, useEffect, useState } from 'react'
import './Collection.css'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {

    const { products } = useContext(ShopContext)

    const [showFilter, setShowFilter] = useState(false)
    const [filterProducts, setFilterProducts] = useState([])
    const [category, setCategory] = useState([])
    const [subCategory, setSubCategory] = useState([])
    const [sortType, setSortType] = useState('relevant')

    /* CATEGORY TOGGLE */
    const toggleCategory = (e) => {
        const value = e.target.value
        setCategory(prev =>
            prev.includes(value)
                ? prev.filter(item => item !== value)
                : [...prev, value]
        )
    }

    /* SUB CATEGORY TOGGLE */
    const toggleSubCategory = (e) => {
        const value = e.target.value
        setSubCategory(prev =>
            prev.includes(value)
                ? prev.filter(item => item !== value)
                : [...prev, value]
        )
    }

    /* APPLY FILTER */
    const applyFilter = () => {
        let copy = [...products]

        if (category.length > 0) {
            copy = copy.filter(item => category.includes(item.category))
        }

        if (subCategory.length > 0) {
            copy = copy.filter(item => subCategory.includes(item.subCategory))
        }

        setFilterProducts(copy)
    }

    /* SORT */
    const sortProducts = () => {
        let copy = [...filterProducts]

        if (sortType === 'low-high') {
            copy.sort((a, b) => a.price - b.price)
        } else if (sortType === 'high-low') {
            copy.sort((a, b) => b.price - a.price)
        } else {
            applyFilter()
            return
        }

        setFilterProducts(copy)
    }

    useEffect(() => {
        applyFilter()
    }, [category, subCategory, products])

    useEffect(() => {
        sortProducts()
    }, [sortType])

    return (
        <div className="collection-container">

            {/* FILTER SECTION */}
            <div className="filter-section">

                <div
                    className="filter-header"
                    onClick={() => setShowFilter(!showFilter)}
                >
                    <span>FILTERS</span>
                    <img
                        src={assets.dropdown_icon}
                        className={`filter-arrow ${showFilter ? 'rotate' : ''}`}
                        alt=""
                    />
                </div>

                {/* CATEGORY */}
                <div className={`filter-box ${showFilter ? '' : 'hide-mobile'}`}>
                    <p className="filter-title">CATEGORIES</p>

                    <label>
                        <input type="checkbox" value="Men" onChange={toggleCategory} />
                        Men
                    </label>

                    <label>
                        <input type="checkbox" value="Women" onChange={toggleCategory} />
                        Women
                    </label>

                    <label>
                        <input type="checkbox" value="Kids" onChange={toggleCategory} />
                        Kids
                    </label>
                </div>

                {/* TYPE */}
                <div className={`filter-box ${showFilter ? '' : 'hide-mobile'}`}>
                    <p className="filter-title">TYPE</p>

                    <label>
                        <input type="checkbox" value="Topwear" onChange={toggleSubCategory} />
                        Topwear
                    </label>

                    <label>
                        <input type="checkbox" value="Bottomwear" onChange={toggleSubCategory} />
                        Bottomwear
                    </label>

                    <label>
                        <input type="checkbox" value="Winterwear" onChange={toggleSubCategory} />
                        Winterwear
                    </label>
                </div>

            </div>

            {/* PRODUCTS SECTION */}
            <div className="products-section">

                <div className="products-header">
                    <Title text1="ALL" text2="COLLECTIONS" />

                    <select onChange={(e) => setSortType(e.target.value)}>
                        <option value="relevant">Sort by: Relevant</option>
                        <option value="low-high">Low to High</option>
                        <option value="high-low">High to Low</option>
                    </select>
                </div>

                <div className="products-grid">
                    {filterProducts.map((item, index) => (
                        <ProductItem
                            key={index}
                            id={item._id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Collection
