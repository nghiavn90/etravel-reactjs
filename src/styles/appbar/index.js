import { List, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Box } from '@mui/system';

//Container
export const AppBarContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    padding: theme.spacing(1),
    justifyContent: 'center',
    alignItems: 'center',
    margin: theme.spacing(2),
    height: theme.spacing(2),
}));

//Header
export const AppBarHeader = styled(Typography)(({ theme }) => ({
    display: 'flex',
    flexGrow: 1,
    fontSize: '1.2rem',
    fontWeight: 700,
    [theme.breakpoints.down('md')]: {
        justifyContent: 'center',
        alignItems: 'center',
    },
}));

export const AppListMenu = styled(List)(() => ({
    display: 'flex',
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
}));

export const AppBarListMenuStatic = styled(List)(({ theme }) => ({
    display: 'flex',
}));

export const AppBarListMenuStaticMobile = styled(List)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
}));

export const ActionContainerMobile = styled(Box)(({ theme }) => ({
    display: 'flex',
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    alignItems: 'center',
    zIndex: 99,
    borderTop: '1px solid',
    background: '#fff',
}));

export const ActionContainerTopMobile = styled(Box)(({ theme }) => ({
    display: 'flex',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    alignItems: 'center',
    zIndex: 99,
    background: '#fff',
}));

export const ActionContainerDesktop = styled(Box)(({ theme }) => ({
    flexGrow: 0,
}));

export const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
}));
