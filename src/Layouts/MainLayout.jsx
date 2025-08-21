import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const MainLayout = () => {
    return (
        <div>
            <header className='sticky top-0 z-50 bg-red-100'>
                <Navbar></Navbar>
            </header>

            <main className='min-h-[calc(100vh-304px)] w-11/12 mx-auto'>
                <Outlet></Outlet>
            </main>

            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default MainLayout;