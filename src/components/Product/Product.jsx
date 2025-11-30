import { Rating } from '@smastrom/react-rating';
import React from 'react';
import { useLoaderData } from 'react-router';

const Product = () => {
    const product = useLoaderData()

    return (
        <div className="max-w-5xl mx-auto my-10 px-6">
            <div className="flex flex-col lg:flex-row gap-10 items-start">

                {/* Product Image */}
                <div className="w-1/2 lg:w-1/2">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full rounded-lg shadow-md"
                    />
                </div>

                {/* Product Info */}
                <div className="w-full lg:w-1/2 space-y-4">
                    <h2 className="text-3xl font-semibold text-gray-800">
                        {product.title}
                    </h2>

                    <p className="text-sm px-3 py-1 inline-block rounded-full bg-gray-100 text-gray-600">
                        {product.category}
                    </p>

                    <div className="flex items-center gap-2">
                        <Rating style={{ maxWidth: 120 }} value={product.rating.rate} readOnly />
                        <span className="text-gray-600 text-sm">
                            ({product.rating.count} reviews)
                        </span>
                    </div>

                    <p className="text-4xl font-bold text-green-600">${product.price}</p>

                    <p className="text-gray-700 leading-relaxed">
                        {product.description}
                    </p>

                    <button className="bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Product;