import React from 'react';

const Link = ({data}) => {
    return (
        <div>
            <li className='mr-10 text-xl hover:bg-amber-400'>
                <a href={data.path}>{data.name}</a>
            </li>
            
        </div>
    );
};

export default Link;