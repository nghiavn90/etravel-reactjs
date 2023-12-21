import React from 'react';
import 'photoswipe/dist/photoswipe.css';
// import "photoswipe/dist/default-skin/default-skin.css";

import { Gallery, Item } from 'react-photoswipe-gallery';
import { Link } from 'react-router-dom';
const GalleryMore = (props) => {
    const images = props.listImage;
    return (
        <>
            {images ? (
                <Gallery>
                    {images.map((item, index) => (
                        <div className="col-lg-3 col-md-3 col-sm-3" key={index}>
                            <div className="gallery-widget">
                                <Item original={item.url_name} thumbnail={item.url_name} width="1024" height="768">
                                    {({ ref, open }) => (
                                        <Link onClick={open}>
                                            <img ref={ref} className="img-fluid" src={item.url_name} alt={item.alt} />
                                        </Link>
                                    )}
                                </Item>
                            </div>
                        </div>
                    ))}
                </Gallery>
            ) : (
                <div>No Images</div>
            )}
        </>
    );
};
export default GalleryMore;
