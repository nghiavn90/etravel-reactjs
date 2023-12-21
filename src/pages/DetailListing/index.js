import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { loadData } from '../../services';

const DetailListing = () => {
    const slugString = useParams();
    const [product, setProduct] = useState({});
    useEffect(() => {
        const fetchApi = async () => {
            const res = await loadData.product(slugString.slug);
            setProduct(res);
        };
        fetchApi();
    }, []);
    return <></>;
};

export default DetailListing;
