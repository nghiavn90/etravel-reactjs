import { Link } from 'react-router-dom';
import React, { useEffect, useRef, useState } from 'react';

import Tippy from '@tippyjs/react/headless';
import 'tippy.js/dist/tippy.css'; // optional

import * as searchDataService from '../../../services/searchDataService';
import useDebounce from '../../../hooks/useDebounce';
import './searchpanel.scss';

function SeachTabControl() {
    const [searchValue, setSearchValue] = useState('');
    const [searchResults, setSearchResutls] = useState([]);
    const [showResult, setShowResult] = useState(true);
    const [countProduct, setCountProduct] = useState(0);

    const deBounce = useDebounce(searchValue, 800);
    useEffect(() => {
        const fetchApi = async () => {
            const reponse = await searchDataService.searching(deBounce);
            if (reponse) {
                setSearchResutls(reponse.results);
                setCountProduct(reponse.count);
            } else {
                setSearchResutls([]);
            }
        };
        fetchApi();
    }, [deBounce]);

    const handleShowPropper = () => {
        setShowResult(false);
    };

    const typeService = (serviceType) => {
        return;
    };

    console.log(searchResults);
    return <form action="listing-grid-sidebar" method="post"></form>;
}

export default SeachTabControl;
