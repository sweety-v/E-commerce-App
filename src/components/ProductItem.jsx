import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';
import '../components/ProductItem.css';

const ProductItem = ({ id, image, name, price }) => {

    const { currency } = useContext(ShopContext);

    return (
        <Link className="product-link" to={`/product/${id}`}>
            <div className="image-wrapper">
                <img className="product-image" src={image[0]} alt={name} />
            </div>

            <p className="product-name">{name}</p>
            <p className="product-price">
                {currency}{price}
            </p>
        </Link>
    );
};

export default ProductItem;
