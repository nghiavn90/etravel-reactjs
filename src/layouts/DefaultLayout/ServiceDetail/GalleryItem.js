import React from 'react';
import 'photoswipe/dist/photoswipe.css';

import { Gallery, Item } from 'react-photoswipe-gallery';
import { Link } from 'react-router-dom';
const GalleryItem = (props) => {
    const images = props.listImage;
    return (
        <>
            {images ? (
                <Gallery>
                    {images.map((item, index) =>
                        index < 3 ? (
                            <div className="gallery-widget" key={index}>
                                <Item original={item.url_name} thumbnail={item.url_name} width="1024" height="768">
                                    {({ ref, open }) => (
                                        <Link onClick={open}>
                                            <img ref={ref} className="img-fluid" src={item.url_name} alt={item.alt} />
                                        </Link>
                                    )}
                                </Item>
                            </div>
                        ) : null,
                    )}
                </Gallery>
            ) : (
                <div>No Images</div>
            )}
        </>
    );
};
export default GalleryItem;
