import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CurrencyFormat from 'react-currency-format';

import Slider from 'react-slick';

import './destination.scss';

import routes, { BASE_IMG_URL } from '../../configs/routes';
import * as loadDataService from '../../services/loadDataService';
//Images

function Destination() {
    const settings = {
        dots: true,
        arrows: false,
        infinite: false,
        lazyLoad: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        draggable: true,
        swipe: true,
        swipeToSlide: true,
        infinite: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true,
                },
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchApi = async () => {
            const results = await loadDataService.feature('feature', 1);
            setProducts(results);
        };
        fetchApi();
    }, []);

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-sm-12">
                        <div className="title-blk">
                            <div className="title-left">
                                <h2>DỊCH VỤ NỔI BẬT</h2>
                                <h5>Còn rất nhiều những dịch vụ Hot phía trước</h5>
                            </div>
                            <div className="theme-btn">
                                <Link to={routes.listing} className="search-btn">
                                    Xem tấc cả
                                    <span>
                                        <i className="feather-arrow-right" />
                                    </span>
                                </Link>
                            </div>
                        </div>
                        <div className="destination-carousel">
                            {products ? (
                                <Slider {...settings} className="destination-slider owl-theme">
                                    {products.map((item) => (
                                        <div className="destination-widget" key={item.id}>
                                            <Link to={routes.detailListing} className="desti-link">
                                                <img
                                                    src={BASE_IMG_URL + item.thumbnail}
                                                    className="img-fluid"
                                                    alt="find your destination"
                                                />
                                                <div className="desti-country-list">
                                                    <span className="desti-btn">{item.name}</span>
                                                </div>
                                            </Link>
                                            <div className="overlay-blk">
                                                <CurrencyFormat
                                                    value={item.price}
                                                    displayType={'text'}
                                                    thousandSeparator={true}
                                                    renderText={(value) => <h3>{value}</h3>}
                                                    suffix={'đ'}
                                                />

                                                <div className="theme-btn">
                                                    <Link to="#" className="search-btn">
                                                        Chi tiết
                                                        <span>
                                                            <i className="feather-arrow-right" />
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </Slider>
                            ) : (
                                <div>No Items</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Destination;
