import config from '../../configs';
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import React from 'react';
import AppBarMobile from './AppBarMobile';
import AppBarDesktop from './AppBarDesktop';

const staticMenu = [
    {
        id: 1,
        label: 'Trang chủ',
        path: config.routes.home,
    },
    {
        id: 2,
        label: 'Dịch vụ',
        path: config.routes.service,
    },
    {
        id: 3,
        label: 'Về chúng tôi',
        path: config.routes.about,
    },
    {
        id: 4,
        label: 'Liên hệ',
        path: config.routes.contact,
    },
    {
        id: 5,
        label: 'Tin tức',
        path: config.routes.blogs,
    },
];

export const MuiAppBar = () => {
    const theme = useTheme();
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    return (
        <>
            {matches ? (
                <AppBarMobile matches={matches} staticMenu={staticMenu} />
            ) : (
                <AppBarDesktop matches={matches} staticMenu={staticMenu} />
            )}
        </>
    );
};
