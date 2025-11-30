import React from 'react';
import { useLoaderData } from 'react-router';
import SingleProduct from './../../components/Product/SingleProduct';

const AllProductsPage = () => {
    const data = useLoaderData()
    // console.log(data);
    return (
        <div className='m-4'>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
                {
                    data.map(single => <SingleProduct key={single.id} single={single}></SingleProduct>)
                }
            </div>
        </div>
    );
};

export default AllProductsPage;