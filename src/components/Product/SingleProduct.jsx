import { Rating } from '@smastrom/react-rating';
import React from 'react';
import '@smastrom/react-rating/style.css'
import { Link } from 'react-router';

const SingleProduct = ({ single }) => {
    const { id, title, price, description, category, image, rating } = single;
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={image}
                        alt="product"
                        className="w-50 h-50 object-contain"
                    />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {title.slice(0, 30)}...
                    </h2>
                    <div className="card-actions justify-end">
                        <span className="text-xl text-red-500 font-bold">${price}</span>
                    </div>
                    <div className="card-actions justify-start">
                        <div className="badge badge-outline">{category}</div>
                    </div>
                    <Rating
                        style={{ maxWidth: 100 }}
                        value={rating.rate}
                        readOnly
                    />
                    <p>{description.slice(0, 120)}... <Link to={`/product/${id}`} className='text-blue-500'>Read More</Link></p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-secondary">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleProduct;