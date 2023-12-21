import { Container, ImageList, ImageListItem, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import { ImageLogoItem } from '../../styles/partner';

const partnerData = [
    {
        id: 1,
        thumb: 'https://anyahotel.com/wp-content/uploads/2023/06/ANYA-GROUP-1024x415.png',
    },
    {
        id: 2,
        thumb: 'https://flchotelsresorts.com/images/config/hotel-_-resort_1652782931.png',
    },
    {
        id: 3,
        thumb: 'https://phuongdonghotel.vn/wp-content/uploads/2019/08/LogoKSPhuongDong2_OK.png',
    },
    {
        id: 4,
        thumb: 'https://mentohotel.com.vn/files/images/banner/LOGO%20MENTO%201.png',
    },
    {
        id: 5,
        thumb: 'https://www.hoangyenhotel.com.vn/images/logo.png',
    },
    {
        id: 6,
        thumb: 'https://canarygoldhotel.com/assets/images/logo.png',
    },
    {
        id: 7,
        thumb: 'https://www.hoteljob.vn/uploads/images/18-12-20-18/IMG_1486.jpg',
    },
    {
        id: 8,
        thumb: 'https://anyahotel.com/wp-content/uploads/2023/06/ANYA-GROUP-1024x415.png',
    },
    {
        id: 9,
        thumb: 'https://fleurdelys.vn/wp-content/uploads/2022/11/cropped-Logo-FDL-Hotel-Resort-01-2-e1669188055624.jpg',
    },
];

function Partner() {
    const theme = useTheme();
    const mobile = useMediaQuery(theme.breakpoints.down('md'));
    return (
        <Container>
            <Typography variant="h4" sx={{ fontWeight: 'bold', textAlign: 'center', marginTop: theme.spacing(5) }}>
                {'Đối tác của chúng tôi'}
            </Typography>
            {mobile ? (
                <ImageList cols={3} gap={8}>
                    {partnerData?.map((item, index) => (
                        <ImageLogoItem key={index}>
                            <img src={`${item.thumb}?w=75&fit=crop&auto=format&dpr=2`} loading="lazy" />
                        </ImageLogoItem>
                    ))}
                </ImageList>
            ) : (
                <ImageList cols={5} gap={8}>
                    {partnerData?.map((item, index) => (
                        <ImageLogoItem key={index}>
                            <img src={`${item.thumb}?w=75&fit=crop&auto=format&dpr=2`} loading="lazy" />
                        </ImageLogoItem>
                    ))}
                </ImageList>
            )}
        </Container>
    );
}

export default Partner;
