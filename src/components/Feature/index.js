import {
    Button,
    Card,
    CardActions,
    CardContent,
    CardMedia,
    Container,
    Divider,
    Grid,
    Stack,
    Typography,
    useMediaQuery,
} from '@mui/material';
import React from 'react';
import { useTheme } from '@mui/material';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ShareIcon from '@mui/icons-material/Share';
import { BASE_IMG_URL } from '../../configs/routes';
import CurrencyFormat from 'react-currency-format';
import {
    FeatureBannerContainer,
    FeatureContent,
    FeatureFooterContainer,
    FeatureItem,
    FeatureItemContainer,
    FeatureThumbnail,
} from '../../styles/feature';
import Slider from 'react-slick';
import { NextArrowButton, PrevArrowButton } from '../Slider';

const featureData = [
    {
        id: 5,
        name: 'Quy Nhơn - Eo Gió - Phú Yên - ...-1700745949-2',
        category: {
            id: 6,
            name: 'Tour cắm trại Phú Yên',
            subject: 'Tour cắm trại Phú Yên',
            local_region: 2,
            thumbnail: null,
        },
        price: 5790000,
        slug: 'quy-nhon-eo-gio-phu-yen-1700745949-2',
        description: '<p>Quy Nhơn - Eo Gi&oacute; - Ph&uacute; Y&ecirc;n - G&agrave;nh Đ&aacute; Dĩa</p>',
        sale_price: 5760000,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/xf0ehtkcz27v7f6dvkpk',
        tags: [
            {
                id: 2,
                name: 'Sale',
                thumbnail: 'image/upload/v1701631371/o7u14etro8eqbfn2dleu.jpg',
                order_number: 4,
                slug: 'sale',
            },
        ],
    },
    {
        id: 6,
        name: 'Quy Nhơn - Eo Gió - Phú Yên - ...-1700745949-3',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 5790000,
        slug: 'quy-nhon-eo-gio-phu-yen-1700745949-3',
        description: '<p>Quy Nhơn - Eo Gi&oacute; - Ph&uacute; Y&ecirc;n - G&agrave;nh Đ&aacute; Dĩa</p>',
        sale_price: 5740000,
        visit_count: 1,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/wgsunhownqydahwexzul',
        tags: [
            {
                id: 2,
                name: 'Sale',
                thumbnail: 'image/upload/v1701631371/o7u14etro8eqbfn2dleu.jpg',
                order_number: 4,
                slug: 'sale',
            },
        ],
    },
    {
        id: 7,
        name: 'Quy Nhơn - Eo Gió - Một Ngày T...-1700745949-4',
        category: {
            id: 1,
            name: 'Tour Quy Nhơn',
            subject: 'Tour Quy Nhơn',
            local_region: 7,
            thumbnail: null,
        },
        price: 5790000,
        slug: 'quy-nhon-eo-gio-mot-ngay-t-1700745949-4',
        description:
            '<p>Quy Nhơn - Eo Gi&oacute; - Một Ng&agrave;y Tự Do (Nghỉ dưỡng 2 đ&ecirc;m tại FLC Quy Nhơn 5 sao)</p>',
        sale_price: 4630000,
        visit_count: 45,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/v1701846842/i2zdaxo1e8dem6towlkl.jpg',
        tags: [
            {
                id: 1,
                name: 'Mới',
                thumbnail: 'image/upload/v1701631385/tnk4bitw0nycvtnlcpho.jpg',
                order_number: 5,
                slug: 'moi',
            },
        ],
    },
    {
        id: 9,
        name: 'Phú Yên - Tháp Nghinh Phong - ...-1700745949-6',
        category: {
            id: 2,
            name: 'Tour Phú Yên',
            subject: 'Tour Phú Yên',
            local_region: 8,
            thumbnail: null,
        },
        price: 5990000,
        slug: 'phu-yen-thap-nghinh-phong-1700745949-6',
        description:
            '<p>Ph&uacute; Y&ecirc;n - Th&aacute;p Nghinh Phong - Quy Nhơn - Eo Gi&oacute; - FLC Zoo Safari Park (Nghỉ dưỡng 2 đ&ecirc;m tại FLC Quy Nhơn 5 sao)</p>',
        sale_price: 5700000,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/xhyldrztfcnknpx9k00a',
        tags: [
            {
                id: 2,
                name: 'Sale',
                thumbnail: 'image/upload/v1701631371/o7u14etro8eqbfn2dleu.jpg',
                order_number: 4,
                slug: 'sale',
            },
            {
                id: 5,
                name: 'Nổi bật',
                thumbnail: 'image/upload/v1701631324/iwyjtwu3guig8sr91qgx.jpg',
                order_number: 1,
                slug: 'noi-bat',
            },
        ],
    },
    {
        id: 14,
        name: 'Quy Nhơn - Eo Gió - Khu Du Lịc...-1700745949-11',
        category: {
            id: 5,
            name: 'Tour cắm trại Quy Nhơn Nhơn',
            subject: 'Tour cắm trại Quy Nhơn',
            local_region: 7,
            thumbnail: null,
        },
        price: 5200000,
        slug: 'quy-nhon-eo-gio-khu-du-lic-1700745949-11',
        description:
            '<p>Quy Nhơn - Eo Gi&oacute; - Khu Du Lịch Cồn Chim - Trung T&acirc;m Kh&aacute;m Ph&aacute; Khoa Học - Thưởng Thức Trống Trận T&acirc;y Sơn</p>',
        sale_price: 5100000,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/mz5zc7ftk88lquha8lqe',
        tags: [
            {
                id: 1,
                name: 'Mới',
                thumbnail: 'image/upload/v1701631385/tnk4bitw0nycvtnlcpho.jpg',
                order_number: 5,
                slug: 'moi',
            },
        ],
    },
    {
        id: 17,
        name: 'Đà Nẵng - Quy Nhơn: Bán đảo Sơ...-1700745949-14',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 9390000,
        slug: 'a-nang-quy-nhon-ban-ao-so-1700745949-14',
        description:
            'Đà Nẵng - Quy Nhơn: Bán đảo Sơn Trà - Hội An - KDL Bà Nà - Cầu Vàng - Thánh địa Mỹ Sơn - Gành ráng Tiên Sa - Hàn Mặc Tử - Thập Tháp tự - Chương trình mới',
        sale_price: 7980000,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/yoz831chvyim6925mh0r',
        tags: [
            {
                id: 2,
                name: 'Sale',
                thumbnail: 'image/upload/v1701631371/o7u14etro8eqbfn2dleu.jpg',
                order_number: 4,
                slug: 'sale',
            },
        ],
    },
];

function Feature() {
    const theme = useTheme();
    const mobile = useMediaQuery(theme.breakpoints.down('md'));
    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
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
                {'Hoạt động nổi bật'}
            </Typography>
            <FeatureBannerContainer>
                <Slider {...settings}>
                    {featureData?.map((item, index) => (
                        <FeatureItem key={index}>
                            <FeatureItemContainer>
                                <FeatureThumbnail>
                                    <img src={BASE_IMG_URL + item.thumbnail} alt={BASE_IMG_URL + item.thumbnail} />
                                </FeatureThumbnail>
                                <FeatureContent>
                                    <Stack sx={{ color: theme.palette.primary.gray100, fontSize: '11px' }}>
                                        {item.category.name}
                                    </Stack>
                                    <Stack>
                                        <Typography variant="h6">{item.name}</Typography>
                                    </Stack>
                                    <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                                        <Typography variant="span" sx={{ fontSize: '0.9rem', display: 'flex' }}>
                                            <RemoveRedEyeIcon
                                                sx={{ width: '0.9rem', height: 'auto', marginRight: '5px' }}
                                            />
                                            {item.visit_count} views
                                        </Typography>
                                        <Typography variant="span" sx={{ fontSize: '0.9rem', display: 'flex' }}>
                                            <ThumbUpIcon sx={{ width: '0.9rem', height: 'auto', marginRight: '5px' }} />
                                            {item.likes} like
                                        </Typography>
                                        <Typography variant="span" sx={{ fontSize: '0.9rem', display: 'flex' }}>
                                            <ShareIcon sx={{ width: '0.9rem', height: 'auto', marginRight: '5px' }} />
                                            {item.shares} share
                                        </Typography>
                                    </Stack>
                                    <Stack direction="row">
                                        {item.tags?.map((t) => (
                                            <Typography
                                                key={t.id}
                                                sx={{
                                                    display: 'flex',
                                                    padding: '2px 15px',
                                                    background: theme.palette.primary.main,
                                                    borderRadius: '15px',
                                                    margin: '5px 5px',
                                                    color: 'white',
                                                    fontSize: '11px',
                                                    cursor: 'pointer',
                                                }}
                                            >
                                                {t.name}
                                            </Typography>
                                        ))}
                                    </Stack>
                                    <Stack direction="row" sx={{ justifyContent: 'start' }}>
                                        <Typography
                                            variant="p"
                                            sx={{ paddingRight: '5px', color: theme.palette.primary.main }}
                                        >
                                            <CurrencyFormat
                                                value={item.sale_price}
                                                displayType={'text'}
                                                thousandSeparator={true}
                                                renderText={(value) => (
                                                    <h4>
                                                        {'Chỉ còn: '}
                                                        {value}
                                                    </h4>
                                                )}
                                                suffix={'đ'}
                                            />
                                        </Typography>
                                        <Typography variant="p" sx={{ textDecoration: 'line-through' }}>
                                            <CurrencyFormat
                                                value={item.price}
                                                displayType={'text'}
                                                thousandSeparator={true}
                                                renderText={(value) => (
                                                    <h5>
                                                        {'Giá: '}
                                                        {value}
                                                    </h5>
                                                )}
                                                suffix={'đ'}
                                            />
                                        </Typography>
                                    </Stack>
                                    <Stack>
                                        <Typography
                                            sx={{
                                                display: 'flex',
                                                padding: '1px 15px',
                                                fontSize: '11px',
                                                background: theme.palette.secondary.main,
                                                borderRadius: '15px',
                                                margin: '0px 5px',
                                                color: 'white',
                                            }}
                                        >
                                            {'Đã được chứng thực hỗ trợ giá bởi Logo'}
                                        </Typography>
                                    </Stack>
                                </FeatureContent>
                            </FeatureItemContainer>
                        </FeatureItem>
                    ))}
                </Slider>
                <FeatureFooterContainer>
                    <Button variant="outlined" sx={{ margin: 'auto', padding: `5px ${theme.spacing(8)}` }}>
                        Xem thêm
                    </Button>
                </FeatureFooterContainer>
            </FeatureBannerContainer>
        </>
    );
}

export default Feature;
