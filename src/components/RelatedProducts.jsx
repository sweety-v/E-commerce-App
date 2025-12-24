import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'
import './RelatedProducts.css'

const RelatedProducts = ({ category, subCategory }) => {
    const { products } = useContext(ShopContext)
    const [related, setRelated] = useState([])

    useEffect(() => {
        if (!products.length || !category || !subCategory) return

        const filteredProducts = products.filter(
            (item) =>
                item.category === category &&
                item.subCategory === subCategory
        )

        setRelated(filteredProducts.slice(0, 5))
    }, [products, category, subCategory])

    if (related.length === 0) return null

    return (
        <div className="related-container">
            <div className="related-title">
                <Title text1="RELATED" text2="PRODUCTS" />
            </div>

            <div className="related-grid">
                {related.map((item) => (
                    <ProductItem
                        key={item._id}
                        id={item._id}
                        name={item.name}
                        price={item.price}
                        image={item.image}
                    />
                ))}
            </div>
        </div>
    )
}

export default RelatedProducts
