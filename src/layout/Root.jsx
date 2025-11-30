import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

const Root = () => {
    // const { state } = useNavigation();
    // console.log(state);
    return (
        <div>


            <div className='sticky top-0 z-1'>
                <Navbar></Navbar>
            </div>
            <div className='max-w-7xl mx-auto m-2 p-2'>
                <Outlet></Outlet>
                {/* {state == "loading" ? "loading" : <Outlet></Outlet>} */}
            </div>

            <Footer></Footer>


        </div>
    );
};

export default Root;