import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets/assets'
import './Product.css'
import RelatedProducts from '../components/RelatedProducts'

const Product = () => {
    const { productId } = useParams()
    const { products, currency, addToCart } = useContext(ShopContext)

    const [productData, setProductData] = useState(null)
    const [image, setImage] = useState('')
    const [size, setSize] = useState('')

    useEffect(() => {
        const product = products.find(item => item._id === productId)
        if (product) {
            setProductData(product)
            setImage(product.image[0])
        }
    }, [productId, products])

    if (!productData) return <div className="opacity-0"></div>

    return (
        <div className="product-container">

            {/* PRODUCT SECTION */}
            <div className="product-main">

                {/* IMAGES */}
                <div className="product-images">
                    <div className="thumbnail-list">
                        {productData.image.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt=""
                                className="thumbnail"
                                onClick={() => setImage(img)}
                            />
                        ))}
                    </div>

                    <div className="main-image">
                        <img src={image} alt="" />
                    </div>
                </div>

                {/* INFO */}
                <div className="product-info">
                    <h1 className="product-title">{productData.name}</h1>

                    <div className="rating">
                        <img src={assets.star_icon} alt="" />
                        <img src={assets.star_icon} alt="" />
                        <img src={assets.star_icon} alt="" />
                        <img src={assets.star_icon} alt="" />
                        <img src={assets.star_dull_icon} alt="" />
                        <span>(122)</span>
                    </div>

                    <p className="price">
                        {currency}{productData.price}
                    </p>

                    <p className="description">{productData.description}</p>

                    {/* SIZE */}
                    <div className="sizes">
                        <p>Select Size</p>
                        <div className="size-list">
                            {productData.sizes.map((item, index) => (
                                <button
                                    key={index}
                                    className={`size-btn ${item === size ? 'active' : ''}`}
                                    onClick={() => setSize(item)}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        className="add-to-cart"
                        onClick={() => addToCart(productData._id, size)}
                    >
                        ADD TO CART
                    </button>

                    <hr />

                    <div className="extra-info">
                        <p>100% Original product.</p>
                        <p>Cash on delivery available.</p>
                        <p>Easy return within 7 days.</p>
                    </div>
                </div>
            </div>

            {/* DESCRIPTION */}
            <div className="product-description">
                <div className="desc-tabs">
                    <b>Description</b>
                    <span>Review (122)</span>
                </div>

                <div className="desc-content">
                    <p>
                        An e-commerce website facilitates buying and selling of products
                        online, offering convenience and global reach.
                    </p>
                    <p>
                        Each product has its own page with images, prices and variations.
                    </p>
                </div>
            </div>
            <RelatedProducts
                category={productData.category}
                subCategory={productData.subCategory}
            />
        </div>
    )
}

export default Product
