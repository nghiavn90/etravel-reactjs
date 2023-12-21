import { Avatar, Box, Button, Container, Divider, Link, Stack, Typography } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { useTheme, Grid } from '@mui/material';
import LinesEllipsis from 'react-lines-ellipsis';
import {
    RecommendContainer,
    RecommendItem,
    RecommendItemListContainer,
    RecommendItemListContent,
    RecommendItemListThumbnail,
    RecommendList,
} from '../../styles/recommend';
import { BASE_IMG_URL } from '../../configs/routes';
import { HTMLRenderer } from '../../utils/htmlUtils';
import CurrencyFormat from 'react-currency-format';
//Images
const carData = [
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
        id: 27,
        name: 'Du lịch Miền Trung Tour Du lịc...-1700745949-24',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 7590000,
        slug: 'du-lich-mien-trung-tour-du-lic-1700745949-24',
        description: 'Du lịch Miền Trung Tour Du lịch Quy Nhơn - Phú Yên từ Sài Gòn 2023',
        sale_price: null,
        visit_count: 27,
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
        id: 41,
        name: 'Du lịch Tết Dương lịch Phú Yên...-1700745949-38',
        category: {
            id: 2,
            name: 'Tour Phú Yên',
            subject: 'Tour Phú Yên',
            local_region: 8,
            thumbnail: null,
        },
        price: 7590000,
        slug: 'du-lich-tet-duong-lich-phu-yen-1700745949-38',
        description: 'Du lịch Tết Dương lịch Phú Yên - Quy Nhơn - KDL Hầm Hồ từ Sài Gòn 2021',
        sale_price: null,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/bpfq0tjxd6vmatns4r4o',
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
        id: 54,
        name: 'Hồng Kông dịp Hè giá tốt từ Sài Gòn (T6/…MS-10717',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 2600000,
        slug: 'hong-kong-dip-he-gia-tot-tu-sai-gon-t6ms-10717',
        description:
            'Chương trình Du lịch Hè Hồng Kông cùng Du lịch Việt sẽ đưa du khách đến thăm nơi được mệnh danh là Paris của Châu Á sẽ giúp bạn có được nhiều trải nghiệm thú vị cho kỳ nghỉ của mình. Tuy không sở hữu nhiều thắng cảnh thiên nhiên hùng vĩ, những Hồng Kông vẫn là điểm đến thu hút được hàng triệu du khách quốc tế đến tham quan và nghỉ dưỡng, mua sắm....Đặc biệt Hồng Kông là một trong những nơi có sự phát triển tột bậc mang dáng dấp châu Âu, hòa quyện được hai yếu tố Đông – Tây, song nơi đây vẫn giữ được những bản sắc rất riêng trong một nền kinh tế hùng mạnh và văn minh. Xem thêm »',
        sale_price: null,
        visit_count: 4,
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
        id: 56,
        name: 'Miền Trung Sài Gòn - Quảng Ngãi - Lý Sơn…MS-11121',
        category: {
            id: 2,
            name: 'Tour Phú Yên',
            subject: 'Tour Phú Yên',
            local_region: 8,
            thumbnail: null,
        },
        price: 3010000,
        slug: 'mien-trung-sai-gon-quang-ngai-ly-sonms-11121',
        description:
            'Du Lịch Miền Trung - Miền Trung, vùng đất “địa linh nhân kiệt” được thiên nhiên ưu ái ban tặng nhiều danh lam thắng cảnh đẹp như tranh vẽ, hòa cùng những con người hiền hòa với nét văn hóa độc đáo, đậm đà bản sắc luôn tạo nên một sức hút mãnh liệt đối với du khách. Xem thêm »',
        sale_price: null,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/xhyldrztfcnknpx9k00a',
        tags: [
            {
                id: 4,
                name: 'Hot trend',
                thumbnail: 'image/upload/v1701631398/qh2vhgk5iwrbipvdyoep.jpg',
                order_number: 2,
                slug: 'hot-trend',
            },
        ],
    },
];
const tourData = [
    {
        id: 4,
        name: 'Quy Nhơn - Eo Gió - Phú Yên - ...-1700745949-1',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 4990000,
        slug: 'quy-nhon-eo-gio-phu-yen-1700745949-1',
        description:
            '<p>Quy Nhơn - Eo Gi&oacute; - Ph&uacute; Y&ecirc;n - G&agrave;nh Đ&aacute; Dĩa - K&iacute;ch Cầu Du Lịch</p>',
        sale_price: 4960000,
        visit_count: 3,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/ccd3mecj7f7e04ixm8rv',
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
        id: 18,
        name: 'Đà Nẵng - Quy Nhơn: Bán đảo Sơ...-1700745949-15',
        category: {
            id: 1,
            name: 'Tour Quy Nhơn',
            subject: 'Tour Quy Nhơn',
            local_region: 7,
            thumbnail: null,
        },
        price: 9390000,
        slug: 'a-nang-quy-nhon-ban-ao-so-1700745949-15',
        description:
            'Đà Nẵng - Quy Nhơn: Bán đảo Sơn Trà - Hội An - KDL Bà Nà - Cầu Vàng - Thánh địa Mỹ Sơn - Gành ráng Tiên Sa - Hàn Mặc Tử - Thập Tháp tự - Chương trình mới',
        sale_price: 9290000,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/ccd3mecj7f7e04ixm8rv',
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
        id: 19,
        name: 'Du lịch Quy Nhơn - Phú Yên mùa...-1700745949-16',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 5790000,
        slug: 'du-lich-quy-nhon-phu-yen-mua-1700745949-16',
        description: 'Du lịch Quy Nhơn - Phú Yên mùa Thu từ Sài Gòn giá tốt 2023',
        sale_price: null,
        visit_count: 0,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/xf0ehtkcz27v7f6dvkpk',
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
        id: 20,
        name: 'Du lịch Quy Nhơn - Phú Yên Tết...-1700745949-17',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 5790000,
        slug: 'du-lich-quy-nhon-phu-yen-tet-1700745949-17',
        description: 'Du lịch Quy Nhơn - Phú Yên Tết Nguyên Đán 4 ngày 3 đêm từ Sài Gòn 2024',
        sale_price: null,
        visit_count: 0,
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
];

const hotelData = [
    {
        id: 2,
        name: 'Tour Phú Yên 1 ngày',
        category: {
            id: 2,
            name: 'Tour Phú Yên',
            subject: 'Tour Phú Yên',
            local_region: 8,
            thumbnail: null,
        },
        price: 600000,
        slug: 'tour-phu-yen-1-ngay',
        description: '<p>Tour ph&uacute; y&ecirc;n với nhiều điều th&uacute; vị đang chờ đ&oacute;n</p>',
        sale_price: 500000,
        visit_count: 124,
        likes: 4,
        shares: 1,
        thumbnail: 'image/upload/ccd3mecj7f7e04ixm8rv',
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
        id: 3,
        name: 'Tour Thành Phố',
        category: {
            id: 1,
            name: 'Tour Quy Nhơn',
            subject: 'Tour Quy Nhơn',
            local_region: 7,
            thumbnail: null,
        },
        price: 400000,
        slug: 'tour-thanh-pho',
        description: '<p>This is description</p>',
        sale_price: null,
        visit_count: 35,
        likes: 1,
        shares: 0,
        thumbnail: 'image/upload/ccd3mecj7f7e04ixm8rv',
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
        id: 8,
        name: 'Quy Nhơn - Eo Gió - Phú Yên - ...-1700745949-5',
        category: {
            id: 3,
            name: 'Tour Quy Nhơn - Phú Yên',
            subject: 'Tour Quy Nhơn - Phú Yên',
            local_region: 7,
            thumbnail: null,
        },
        price: 5790000,
        slug: 'quy-nhon-eo-gio-phu-yen-1700745949-5',
        description:
            '<p>Quy Nhơn - Eo Gi&oacute; - Ph&uacute; Y&ecirc;n - G&agrave;nh Đ&aacute; Dĩa - Tết Dương Lịch</p>',
        sale_price: 5770000,
        visit_count: 28,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/bpfq0tjxd6vmatns4r4o',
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
        id: 10,
        name: 'Phú Yên - Tháp Nghinh Phong - ...-1700745949-7',
        category: {
            id: 2,
            name: 'Tour Phú Yên',
            subject: 'Tour Phú Yên',
            local_region: 8,
            thumbnail: null,
        },
        price: 650000,
        slug: 'phu-yen-thap-nghinh-phong-1700745949-7',
        description:
            '<p>Ph&uacute; Y&ecirc;n - Th&aacute;p Nghinh Phong - Quy Nhơn - Eo Gi&oacute; - FLC Zoo Safari Park (Nghỉ dưỡng 2 đ&ecirc;m tại FLC Quy Nhơn 5 sao)</p>',
        sale_price: null,
        visit_count: 1,
        likes: 0,
        shares: 0,
        thumbnail: 'image/upload/yoz831chvyim6925mh0r',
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
];

function Recommend() {
    const theme = useTheme();
    return (
        <>
            <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center', marginTop: theme.spacing(5) }}>
                {'Dịch vụ mới nhất'}
            </Typography>
            <RecommendContainer>
                <Grid container spacing={2}>
                    <Grid item lg={4} md={6} sm={12} xs={12}>
                        <RecommendItem>
                            <Typography
                                variant="h5"
                                sx={{
                                    textAlign: 'center',
                                    fontWeight: 500,
                                    marginY: theme.spacing(2),
                                }}
                            >
                                {'Khách sạn mới 2024'}
                            </Typography>
                            <Divider />
                            <RecommendList>
                                {hotelData?.map((hotel) => (
                                    <RecommendItemListContainer key={hotel.id}>
                                        <RecommendItemListThumbnail>
                                            <Avatar alt={hotel.name} src={BASE_IMG_URL + hotel.thumbnail} />
                                        </RecommendItemListThumbnail>
                                        <RecommendItemListContent>
                                            <Link
                                                href={hotel.slug}
                                                sx={{
                                                    textDecoration: 'none',
                                                    color: theme.palette.secondary.main,
                                                }}
                                            >
                                                <Typography variant="span" sx={{ fontWeight: 500 }}>
                                                    <LinesEllipsis
                                                        text={hotel.name}
                                                        maxLine="1"
                                                        ellipsis="..."
                                                        trimRight
                                                        basedOn="letters"
                                                    />
                                                </Typography>
                                            </Link>
                                            <Stack direction="row" spacing={2}>
                                                {hotel.sale_price ? (
                                                    <>
                                                        <Typography
                                                            variant="span"
                                                            sx={{
                                                                fontWeight: 500,
                                                                background: theme.palette.primary.main,
                                                                padding: '2px 10px',
                                                                color: '#fff',
                                                                borderRadius: '15px',
                                                            }}
                                                        >
                                                            <CurrencyFormat
                                                                value={hotel.sale_price}
                                                                displayType={'text'}
                                                                thousandSeparator={true}
                                                                suffix={'đ'}
                                                            />
                                                        </Typography>
                                                        <Typography
                                                            variant="span"
                                                            sx={{ fontWeight: 400, textDecoration: 'line-through' }}
                                                        >
                                                            <CurrencyFormat
                                                                value={hotel.price}
                                                                displayType={'text'}
                                                                thousandSeparator={true}
                                                                suffix={'đ'}
                                                            />
                                                        </Typography>
                                                    </>
                                                ) : (
                                                    <Typography variant="span" sx={{ fontWeight: 400 }}>
                                                        <CurrencyFormat
                                                            value={hotel.price}
                                                            displayType={'text'}
                                                            thousandSeparator={true}
                                                            suffix={'đ'}
                                                        />
                                                    </Typography>
                                                )}
                                            </Stack>
                                        </RecommendItemListContent>
                                    </RecommendItemListContainer>
                                ))}
                            </RecommendList>
                            <Button
                                variant="contained"
                                sx={{ display: 'flex', margin: 'auto', padding: `5px ${theme.spacing(8)}` }}
                            >
                                Xem thêm
                            </Button>
                        </RecommendItem>
                    </Grid>
                    <Grid item lg={4} md={6} sm={12} xs={12}>
                        <RecommendItem>
                            <Typography
                                variant="h5"
                                sx={{ textAlign: 'center', fontWeight: 500, marginY: theme.spacing(2) }}
                            >
                                {'Tour mới 2024'}
                            </Typography>
                            <Divider />
                            <RecommendList>
                                {tourData?.map((tour) => (
                                    <RecommendItemListContainer key={tour.id}>
                                        <RecommendItemListThumbnail>
                                            <Avatar alt={tour.name} src={BASE_IMG_URL + tour.thumbnail} />
                                        </RecommendItemListThumbnail>
                                        <RecommendItemListContent>
                                            <Link
                                                href={tour.slug}
                                                sx={{
                                                    textDecoration: 'none',
                                                    color: theme.palette.secondary.main,
                                                }}
                                            >
                                                <Typography variant="span" sx={{ fontWeight: 500 }}>
                                                    <LinesEllipsis
                                                        text={tour.name}
                                                        maxLine="1"
                                                        ellipsis="..."
                                                        trimRight
                                                        basedOn="letters"
                                                    />
                                                </Typography>
                                            </Link>
                                            <Stack direction="row" spacing={2}>
                                                {tour.sale_price ? (
                                                    <>
                                                        <Typography
                                                            variant="span"
                                                            sx={{
                                                                fontWeight: 500,
                                                                background: theme.palette.primary.main,
                                                                padding: '2px 10px',
                                                                color: '#fff',
                                                                borderRadius: '15px',
                                                            }}
                                                        >
                                                            <CurrencyFormat
                                                                value={tour.sale_price}
                                                                displayType={'text'}
                                                                thousandSeparator={true}
                                                                suffix={'đ'}
                                                            />
                                                        </Typography>
                                                        <Typography
                                                            variant="span"
                                                            sx={{ fontWeight: 400, textDecoration: 'line-through' }}
                                                        >
                                                            <CurrencyFormat
                                                                value={tour.price}
                                                                displayType={'text'}
                                                                thousandSeparator={true}
                                                                suffix={'đ'}
                                                            />
                                                        </Typography>
                                                    </>
                                                ) : (
                                                    <Typography variant="span" sx={{ fontWeight: 400 }}>
                                                        <CurrencyFormat
                                                            value={tour.price}
                                                            displayType={'text'}
                                                            thousandSeparator={true}
                                                            suffix={'đ'}
                                                        />
                                                    </Typography>
                                                )}
                                            </Stack>
                                        </RecommendItemListContent>
                                    </RecommendItemListContainer>
                                ))}
                            </RecommendList>
                            <Button
                                variant="contained"
                                sx={{ display: 'flex', margin: 'auto', padding: `5px ${theme.spacing(8)}` }}
                            >
                                Xem thêm
                            </Button>
                        </RecommendItem>
                    </Grid>
                    <Grid item lg={4} md={6} sm={12} xs={12}>
                        <RecommendItem>
                            <Typography
                                variant="h5"
                                sx={{ textAlign: 'center', fontWeight: 500, marginY: theme.spacing(2) }}
                            >
                                {'Thuê xe mới 2024'}
                            </Typography>
                            <Divider />
                            <RecommendList>
                                {carData?.map((car) => (
                                    <RecommendItemListContainer key={car.id}>
                                        <RecommendItemListThumbnail>
                                            <Avatar alt={car.name} src={BASE_IMG_URL + car.thumbnail} />
                                        </RecommendItemListThumbnail>
                                        <RecommendItemListContent>
                                            <Link
                                                href={car.slug}
                                                sx={{
                                                    textDecoration: 'none',
                                                    color: theme.palette.secondary.main,
                                                }}
                                            >
                                                <Typography variant="span" sx={{ fontWeight: 500 }}>
                                                    <LinesEllipsis
                                                        text={car.name}
                                                        maxLine="1"
                                                        ellipsis="..."
                                                        trimRight
                                                        basedOn="letters"
                                                    />
                                                </Typography>
                                            </Link>
                                            <Stack direction="row" spacing={2}>
                                                {car.sale_price ? (
                                                    <>
                                                        <Typography
                                                            variant="span"
                                                            sx={{
                                                                fontWeight: 500,
                                                                background: theme.palette.primary.main,
                                                                padding: '2px 10px',
                                                                color: '#fff',
                                                                borderRadius: '15px',
                                                            }}
                                                        >
                                                            <CurrencyFormat
                                                                value={car.sale_price}
                                                                displayType={'text'}
                                                                thousandSeparator={true}
                                                                suffix={'đ'}
                                                            />
                                                        </Typography>
                                                        <Typography
                                                            variant="span"
                                                            sx={{ fontWeight: 400, textDecoration: 'line-through' }}
                                                        >
                                                            <CurrencyFormat
                                                                value={car.price}
                                                                displayType={'text'}
                                                                thousandSeparator={true}
                                                                suffix={'đ'}
                                                            />
                                                        </Typography>
                                                    </>
                                                ) : (
                                                    <Typography variant="span" sx={{ fontWeight: 400 }}>
                                                        <CurrencyFormat
                                                            value={car.price}
                                                            displayType={'text'}
                                                            thousandSeparator={true}
                                                            suffix={'đ'}
                                                        />
                                                    </Typography>
                                                )}
                                            </Stack>
                                        </RecommendItemListContent>
                                    </RecommendItemListContainer>
                                ))}
                            </RecommendList>
                            <Button
                                variant="contained"
                                sx={{ display: 'flex', margin: 'auto', padding: `5px ${theme.spacing(8)}` }}
                            >
                                Xem thêm
                            </Button>
                        </RecommendItem>
                    </Grid>
                </Grid>
            </RecommendContainer>
        </>
    );
}

export default Recommend;
