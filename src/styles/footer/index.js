import { Box, List, ListItem, ListItemButton, styled } from '@mui/material';

export const FooterContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    background: theme.palette.secondary.main,
    color: '#fff',
}));
export const FooterItemListContainer = styled(List)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',

    '.MuiListItemText-root .MuiListItemText-primary': {
        fontWeight: 'bold',
        margin: '0px 17px',
        fontSize: '18px',
    },
    '.MuiListItemButton-gutters': {
        fontSize: '13px',
    },
}));

export const FooterItemLogo = styled(ListItemButton)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    img: {
        width: '32px',
    },
}));
