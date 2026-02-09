import React from 'react';
import '@flaticon/flaticon-uicons/css/all/all.css';
const AppCard = (app) => {
    const{companyName,image,downloads,ratingAvg}=app.app;
    
    return (
        <div className='p-3 text-center bg-white flex flex-col justify-between'>
            <div className='mx-auto text-center bg-[#F5F5F5] min-h-[270px] '>
               <img className='max-w-[270px]' src={image} alt="" />   
            </div>
            
            <div>
                <h1 className='text-2xl p-4'>{companyName}</h1>
                <div className='flex justify-between'>
                    <span className='text-green-500 bg-green-200 px-2 rounded'><i class="fi fi-rr-download"></i> {downloads}</span>
                    <span className='text-[#FF8811] bg-orange-200 px-2 rounded'><i class="fi fi-ss-star"></i> {ratingAvg}</span>
                </div>
                
            </div>
        </div>
    );
};

export default AppCard;