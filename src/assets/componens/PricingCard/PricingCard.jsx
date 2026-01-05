import React from 'react';
import PricingFeature from '../PricingFeature/PricingFeature';

const PricingCard = ({ pricing }) => {
    const {name , price , description , features} = pricing
    console.log(pricing)
    return (
        <div className='flex flex-col border-1 bg-amber-700 rounded-2xl p-2'>
            {/* pricing header  */}
            <div>
                <h1 className='text-7xl'>{name}</h1>
                <h2 className='text-3xl font-semibold text-gray-700'>{price}</h2>
            </div>
            {/* card body*/}
            <div className=' bg-amber-200 p-4 rounded-2xl flex-1 mt-8'>
                <p>{description}</p>
                {
                    features.map((feature,index) => <PricingFeature 
                    key={index}
                    feature={feature}></PricingFeature>)
                }
            </div>
            <button className="btn mt-4 bg-gray-900 w-full text-white">Submit</button>
        </div>
    );
};

export default PricingCard;