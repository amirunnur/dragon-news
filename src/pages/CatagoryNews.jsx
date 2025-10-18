import React from 'react';
import { useParams } from 'react-router';

const CatagoryNews = () => {

    const {id} =useParams()
    
    return (
        <div>
            <h1>category news {id}</h1>
        </div>
    );
};

export default CatagoryNews;