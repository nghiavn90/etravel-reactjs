import React, { useState, useEffect, useRef } from 'react';
import routes, { BASE_IMG_URL } from '../../../configs/routes';
import { Link } from 'react-router-dom';
import * as loadDataService from '../../../services/loadDataService';
import Slider from 'react-slick';
import CurrencyFormat from 'react-currency-format';

export const ResultItems = (props) => {
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('hotel');
    const sliderRef = useRef(null);

    const settings = {
        dots: true,
        arrows: false,
        infinite: false,
        lazyLoad: true,
        speed: 1000,
        slidesToShow: 4,
        slidesToScroll: 3,
        draggable: true,
        swipe: true,
        swipeToSlide: true,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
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
                    infinite: true,
                },
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: true,
                },
            },
        ],
    };

    useEffect(() => {
        const fetchApi = async () => {
            const prods = await loadDataService.service(activeTab, 1);
            setProducts(prods);
        };
        fetchApi();
    }, [activeTab]);

    const handleChangeTab = (e) => {
        setActiveTab(e);
        sliderRef.current.slickGoTo(0);
    };
    return (
        <>
            <div className="row justify-content-center">
                <div className="col-lg-12">
                    {props.results ? (
                        <div className="recommended-tabs-blk">
                            <ul className="nav tabs-style gap-3" data-bs-tabs="tabs">
                                {props.results.map((item, index) => (
                                    <li key={index}>
                                        <Link
                                            className={activeTab === item.slug ? 'active' : ''}
                                            aria-current="true"
                                            data-bs-toggle="tab"
                                            to={`#${item.slug}`}
                                            onClick={() => handleChangeTab(item.slug)}
                                        >
                                            <span>
                                                <img src={item.thumbnail} alt={item.name} />
                                            </span>
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                        <div>No items</div>
                    )}
                </div>
            </div>
            <div className="card-body tab-content">
                <div className={activeTab ? 'tab-pane active' : 'tab-pane '} id={`#${activeTab}`}>
                    {products ? (
                        <div className="recommended-carousel">
                            <Slider {...settings} className="recommended-slider owl-theme" ref={sliderRef}>
                                {products.map((prod) => (
                                    <div className="recommended-widget" key={prod.id}>
                                        <div className="img-blk">
                                            <Link to="/service-details">
                                                <img
                                                    src={BASE_IMG_URL + prod.thumbnail}
                                                    className="img-fluid"
                                                    alt="List 1"
                                                />
                                            </Link>
                                            <div className="top-blk">
                                                <p>best seller</p>
                                            </div>
                                        </div>
                                        <div className="content-blk">
                                            <p>
                                                <Link to={'detail-listing/' + prod.slug}>{prod.name}</Link>
                                            </p>
                                            <div className="loc-blk">
                                                <i className="feather-map-pin"></i>
                                                <p>Westminster , London</p>
                                            </div>
                                            <div className="detail-blk">
                                                <p>
                                                    Chỉ từ{' '}
                                                    <CurrencyFormat
                                                        value={prod.price}
                                                        displayType={'text'}
                                                        thousandSeparator={true}
                                                        renderText={(value) => <span>{value}</span>}
                                                        suffix={'đ'}
                                                    />
                                                </p>
                                                <div className="detail-btm-blk">
                                                    <div className="rating-badge">
                                                        <span className="material-icons">star</span>
                                                        4.9
                                                    </div>
                                                    <small>({prod.visit_count} đã xem)</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                    ) : (
                        <div>No tiems</div>
                    )}
                </div>
            </div>
        </>
    );
};
