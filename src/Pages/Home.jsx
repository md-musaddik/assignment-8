import React from 'react';
import playImg from '/src/assets/playstore.png'
import appStoreImg from '/src/assets/fi_5977575.png'
import heroImg from '/src/assets/hero.png'
import useLoadProducts from '../Hooks/useLoadProducts';
import AppCard from '../Components/appCard';
import { Link } from 'react-router';

const Home = () => {
    const {apps,loading,error}=useLoadProducts();
    const featuredApps=apps.slice(0,8)
    console.log()
    return (
        <div className='pt-12 bg-[#F5F5F5]'>
            <div className='w-9/12 mx-auto text-center space-y-4'>
                <h1 className='text-5xl font-bold'>We Build <br/><span className='text-[#632EE3]'>Productive</span> Apps</h1>
                <p>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className='flex gap-4 items-center justify-center mx-auto mb-4'>
                    <button className='flex  items-center border-gray-200 border-2 p-3'><img className='h-[20px] mr-2' src={playImg} alt="" />Google Play</button>
                    <button className='flex items-center border-gray-200 border-2 p-3'><img className='h-[20px] mr-2' src={appStoreImg} alt="" />App Store</button>
                </div>
                <img className='w-[550px] mx-auto' src={heroImg} alt="" />
            </div>
            <div className='bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-9 text-center'>
                <h1 className='text-white text-4xl font-bold mb-4'>Trusted by Millions, Built for You</h1>
                <div className='w-8/12 mx-auto justify-between flex flex-col md:flex-row text-white gap-4'>
                    <div className='space-y-3'>
                        <p>Total Downloads</p>
                        <h1 className='text-6xl  font-bold'>29.6M</h1>
                        <p>21% more than last month</p>
                    </div>
                    <div className='space-y-3'>
                        <p>Total Reviews</p>
                        <h1 className='text-6xl font-bold'>906K</h1>
                        <p>46% more than last month</p>
                    </div>
                    <div className='space-y-3'>
                        <p>Active Apps</p>
                        <h1 className='text-6xl font-bold'>132+</h1>
                        <p>31 more will Launch</p>
                    </div>
                </div>
            </div>
            <div id="HomeApps" className='bg-[#F5F5F5] text-center py-10'>
                <div className='mb-5'>
                    <h1 className='text-5xl font-bold mb-3'>Trending Apps</h1>
                <p>Explore All Trending Apps on the Market developed by us</p>
                </div>
                <div className='w-11/12 mx-auto grid grid-cols-4 gap-5'>
                    {
                        featuredApps.map(app=><AppCard key={app.id} app={app}/>)
                    }
                </div>
            </div>
            <div className='text-center p-5 pb-8'>
                <Link className='btn btn-primary' to={'/apps'}>Show All</Link>
            </div>

        </div>
    );
};

export default Home;