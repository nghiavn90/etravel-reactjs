import { Button, Stack, Typography, useTheme } from '@mui/material';
import React from 'react';
import {
    ExperienceContainer,
    ExperienceContent,
    ExperienceFooterContainer,
    ExperienceItem,
    ExperienceItemContainer,
    ExperienceThumbnail,
    OverLay,
} from '../../styles/experience';
import { NextArrowButton, PrevArrowButton } from '../Slider';
import Slider from 'react-slick';
import { BASE_IMG_URL } from '../../configs/routes';

const experienceData = [
    {
        id: 5,
        name: 'Nổi bật',
        thumbnail: 'image/upload/v1701631324/iwyjtwu3guig8sr91qgx.jpg',
        order_number: 1,
        description: 'Xả hơi cuối tuần với các hoạt động thú vị trong và gần Sài Gòn & Hà Nội cùng Klook!',
        slug: 'noi-bat',
    },
    {
        id: 4,
        name: 'Hot trend',
        thumbnail: 'image/upload/v1701631398/qh2vhgk5iwrbipvdyoep.jpg',
        order_number: 2,
        description: 'Xả hơi cuối tuần với các hoạt động thú vị trong và gần Sài Gòn & Hà Nội cùng Klook!',
        slug: 'hot-trend',
    },
    {
        id: 3,
        name: 'Yêu thích',
        thumbnail: 'image/upload/v1701631354/qx5xbzjbqap0t13h9ewh.jpg',
        order_number: 3,
        description: 'Xả hơi cuối tuần với các hoạt động thú vị trong và gần Sài Gòn & Hà Nội cùng Klook!',
        slug: 'yeu-thich',
    },
    {
        id: 2,
        name: 'Sale',
        thumbnail: 'image/upload/v1701631371/o7u14etro8eqbfn2dleu.jpg',
        order_number: 4,
        description: 'Xả hơi cuối tuần với các hoạt động thú vị trong và gần Sài Gòn & Hà Nội cùng Klook!',
        slug: 'sale',
    },
    {
        id: 1,
        name: 'Mới',
        thumbnail: 'image/upload/v1701631385/tnk4bitw0nycvtnlcpho.jpg',
        order_number: 5,
        description: 'Bảng xếp hạng dịch vụ dựa trên lượt xem hàng tháng, lượt lưu, các đơn hàng và đánh giá',
        slug: 'moi',
    },
    {
        id: 6,
        name: 'Top đặt nhiều',
        thumbnail: 'image/upload/v1701677638/uvaips00nvzsc7cq84kl.jpg',
        order_number: 6,
        description: 'Du lịch từ Nam chí Bắc với giá “hạt dẻ” với các gợi ý từ Klook.',
        slug: 'top-at-nhieu',
    },
];

function Experience() {
    const theme = useTheme();
    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 2,
        nextArrow: <PrevArrowButton />,
        prevArrow: <NextArrowButton />,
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
                    initialSlide: 1,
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
    return (
        <>
            <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center', marginTop: theme.spacing(5) }}>
                {'Trải nghiệm COMBO'}
            </Typography>
            <ExperienceContainer>
                <Slider {...settings}>
                    {experienceData?.map((item, index) => (
                        <ExperienceItem key={index}>
                            <ExperienceItemContainer>
                                <ExperienceThumbnail>
                                    <img src={BASE_IMG_URL + item.thumbnail} alt={BASE_IMG_URL + item.thumbnail} />
                                </ExperienceThumbnail>
                                <OverLay />
                                <ExperienceContent>
                                    <Stack>
                                        <Typography variant="h6">{item.name}</Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography variant="p">{item.description}</Typography>
                                    </Stack>
                                </ExperienceContent>
                                <ExperienceFooterContainer>
                                    <Button variant="contained">Tham khảo</Button>
                                </ExperienceFooterContainer>
                            </ExperienceItemContainer>
                        </ExperienceItem>
                    ))}
                </Slider>
            </ExperienceContainer>
        </>
    );
}

export default Experience;
