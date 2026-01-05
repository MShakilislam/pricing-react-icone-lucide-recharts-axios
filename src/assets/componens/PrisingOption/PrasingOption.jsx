import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DysiPricing from '../DysiPricing/DysiPricing';

const PrasingOption = ({pricingPromis}) => {
    const pricingData = use(pricingPromis)
    console.log(pricingData)
    return (
        <div className='mx-10'>
            <h2 className='text-5xl mb-3'>Get Our Membership</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {/* {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                } */}
                {
                    pricingData.map(pricing => <DysiPricing key={pricing.id} pricing={pricing}></DysiPricing>)
                }
            </div>
        </div>
    );
};

export default PrasingOption;