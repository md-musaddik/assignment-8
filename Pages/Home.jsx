import React from 'react';
import playImg from '../src/assets/playstore.png'
import appStoreImg from '../src/assets/fi_5977575.png'
import heroImg from '../src/assets/hero.png'
const Home = () => {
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
            <div className='bg-gradient-to-r from-violet-600 to-indigo-600 p-5 text-center'>
                <h1 className='text-white text-4xl font-bold'>Trusted by Millions, Built for You</h1>
            </div>
        </div>
    );
};

export default Home;