import React from 'react';
import { VoucherBannerContainer, VoucherFooterContainer, VoucherItem, VoucherThumbnail } from '../../styles/voucher';
import Slider from 'react-slick';
import { Button, Box, Typography, useMediaQuery, useTheme, Divider } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import formatDate from '../../utils/formatDate';
import { NextArrowButton, PrevArrowButton } from '../Slider';

const voucherData = [
    {
        id: 1,
        name: 'Giảm -50K khi đăng ký thành viên',
        discount: 50000.0,
        count: 1000,
        end_date: '2023-12-31',
        thumbnail:
            'https://res.klook.com/image/upload/fl_lossy.progressive,q_85/v1701403917/tetris/image/uynnqwqu3pr6gerghepz.webp',
        active: true,
    },
    {
        id: 2,
        name: 'Voucher đi đảo giảm 200K tiền xe',
        discount: 200000.0,
        count: 15,
        end_date: '2023-12-31',
        thumbnail:
            'https://res.klook.com/image/upload/fl_lossy.progressive,q_auto/c_fill,,w_1920,/v1701338294/tetris/image/mzhlrbrzi2lugksezjrd.webp',
        active: true,
    },
    {
        id: 3,
        name: 'Voucher giảm 5% cho lần đặt thứ 2',
        discount: 0.5,
        count: 200,
        end_date: '2023-12-31',
        thumbnail:
            'https://res.klook.com/image/upload/u_activities:vy89cly6vxzfuvbwdzyb,h_1.0,ar_1160:474,c_scale,e_blur:10000/c_fill,w_1160,h_474/q_80/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/vy89cly6vxzfuvbwdzyb.webp',
        active: true,
    },
    {
        id: 4,
        name: 'Giảm 15% cho đoàn 30 người',
        discount: 0.15,
        count: 500,
        end_date: '2024-01-31',
        thumbnail: 'https://datviettour.com.vn/uploads/images/tin-tuc/khuyen-mai/spa-hoa-bang-lang-mien-phi.png',
        active: true,
    },
    {
        id: 5,
        name: 'Giảm 100k cho du lịch GĐ 4 người',
        discount: 100000.0,
        count: 2000,
        end_date: '2023-12-31',
        thumbnail:
            'https://banvouchervinpearlgiare.com/wp-content/uploads/2018/01/nhanh-tay-mua-voucher-de-tan-huong-uu-dai-cuc-lon-tai-vinpearl.jpg',
        active: true,
    },
];

function VoucherBanner() {
    const theme = useTheme();
    const mobile = useMediaQuery(theme.breakpoints.down('md'));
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
                {'Ưu đãi hấp dẫn'}
            </Typography>
            <VoucherBannerContainer>
                <Slider {...settings}>
                    {voucherData?.map((item, index) => (
                        <VoucherItem key={index}>
                            <VoucherThumbnail>
                                <img src={item.thumbnail} alt={item.name} />
                            </VoucherThumbnail>
                            <VoucherFooterContainer>
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        right: 15,
                                        zIndex: 50,
                                        borderRadius: '15px',
                                        padding: () => theme.spacing(1),
                                        background: 'rgba(181,72,90,.85)',
                                        color: '#fff',
                                        fontWeight: 500,
                                        fontSize: '12px',
                                    }}
                                >
                                    Hạn chót: {formatDate(item.end_date)}
                                </Box>
                            </VoucherFooterContainer>
                        </VoucherItem>
                    ))}
                </Slider>
            </VoucherBannerContainer>
        </>
    );
}

export default VoucherBanner;
