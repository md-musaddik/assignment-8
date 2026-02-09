import React from 'react';
import useLoadProducts from '../Hooks/useLoadProducts';
import AppCard from '../Components/appCard';

const Apps = () => {
    const{apps}=useLoadProducts();
    console.log(apps)
    return (
        <div className='bg-[#F5F5F5] text-center'>
            <div className='w-10/12 mx-auto'>
                <div className='py-9 space-y-3'>
                    <h1 className='text-4xl font-bold'>Our All Applications</h1>
                    <p>Explore All Apps on the Market developed by us. We code for Millions</p>
                </div>
            </div>
            <div></div>
            <div className='w-11/12 mx-auto grid grid-cols-4 gap-5'>
                    {
                        apps.map(app=><AppCard key={app.id} app={app}/>)
                    }
                </div>
        </div>
    );
};

export default Apps;