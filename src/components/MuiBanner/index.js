import React from 'react';
import { CarouselContainer, CarouselContentItem, CarouselItem } from '../../styles/banner';
import Slider from 'react-slick';
import { Button, Typography, useMediaQuery, useTheme } from '@mui/material';

const slickData = [
    {
        id: 1,
        src: 'https://plus.unsplash.com/premium_photo-1687710306899-10a3bfcacf9b?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'BEST SALE FOR MONTH',
        content:
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1702470714576-4f3f73cea3be?q=80&w=2942&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'BEST SALE FOR MONTH 11',
        content:
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1502139214982-d0ad755818d8?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'BEST SALE FOR MONTH 12',
        content:
            'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry',
    },
];

function MuiBanner() {
    const theme = useTheme();
    const mobile = useMediaQuery(theme.breakpoints.down('md'));
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 15000,
        cssEase: 'linear',
    };

    return (
        <CarouselContainer>
            <Slider {...settings}>
                {slickData?.map((item, index) => (
                    <CarouselItem key={index}>
                        <img src={item.src} alt={item.title} />
                        <CarouselContentItem>
                            {mobile ? (
                                <>
                                    <Typography variant="h6" sx={{ fontWeight: 600, textAlign: 'center' }}>
                                        {item.title}
                                    </Typography>
                                </>
                            ) : (
                                <>
                                    <Typography variant="h3" sx={{ fontWeight: 600, textAlign: 'center' }}>
                                        {item.title}
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 300, textAlign: 'center' }}>
                                        {item.content}
                                    </Typography>
                                </>
                            )}
                            <Button variant="contained" sx={{ margin: '0px auto' }}>
                                More
                            </Button>
                        </CarouselContentItem>
                    </CarouselItem>
                ))}
            </Slider>
        </CarouselContainer>
    );
}

export default MuiBanner;
