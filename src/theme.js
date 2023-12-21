import { experimental_extendTheme as extendTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import React from 'react';

export const Colors = {
    primary100: '#FF69B4', //Hong nhat
    primary200: '#de4a97', //Hong nhat 200
    primary300: '#930058', //Hong dam
    accent100: '#FFC0CB', //Nau nhat
    accent200: '#99616c', // Nau dam
    text100: '#000000', // trang
    text200: '#5c5c5c', // Hoi den
    bg100: '#ffffff', // Trang
    bg200: '#f5f5f5', // Xam
    bg300: '#cccccc', // Xam dam
};

const LinkBehavior = React.forwardRef((props, ref) => {
    const { href, ...other } = props;
    return <RouterLink ref={ref} to={href} {...other} />;
});

// A custom theme for this app
export const theme = extendTheme({
    colorSchemes: {
        light: {
            palette: {
                primary: {
                    main: Colors.primary200,
                    gray100: Colors.text200,
                    accent100: Colors.accent100,
                },
                secondary: {
                    main: Colors.primary300,
                },
            },
        },
        dark: {
            palette: {
                primary: {
                    main: '#000',
                },
            },
        },
    },
    components: {
        MuiButton: {
            defaultProps: {
                disableElevation: true,
                disableRipple: true,
            },
        },
        MuiLink: {
            defaultProps: {
                component: LinkBehavior,
            },
        },
        MuiButtonBase: {
            defaultProps: {
                LinkComponent: LinkBehavior,
            },
        },
    },
});

export default theme;
