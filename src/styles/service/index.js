import { Grid, Container, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ServiceBlockContainer = styled(Container)(({ theme }) => ({
    width: '80%',
    height: '300px',
    margin: `0px auto`,
    padding: `${theme.spacing(3)} 0px`,
    justifyContent: 'certer',
    alignContent: 'center',
    position: 'relative',
    borderRadius: '15px',
    overflow: 'hidden',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: '-40%',
        left: '-30%',
        width: '1150px',
        height: '700px',
        background: theme.palette.primary.main,
        borderRadius: `10% 10% 10px 0px`,
        transform: `rotate(35deg)`,
        zIndex: -1,
    },
    '&::after': {
        content: '""',
        position: 'absolute',
        top: 0,
        right: '-20%',
        width: '80%',
        height: '100%',
        background:
            'url("https://images.unsplash.com/photo-1700504312217-a7d07fa8c254?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")', // Đường dẫn đến hình ảnh
        backgroundSize: 'cover',
        zIndex: -2,
    },
}));
export const ServiceTitle = styled(Typography)(({ theme }) => ({
    paddingTop: `${theme.spacing(3)}`,
    lineHeight: theme.spacing(5),
    fontSize: '30px',
    fontWeight: 500,
    color: '#fff',
    [theme.breakpoints.down('md')]: {
        width: '90%',
        paddingTop: 0,
        fontSize: '20px',
        lineHeight: '20px',
    },
    [theme.breakpoints.down('lg')]: {
        width: '90%',
        paddingTop: `${theme.spacing(2)}`,
        lineHeight: theme.spacing(3),
        fontSize: '25px',
    },
}));

export const ServiceSubTitle = styled(Typography)(({ theme }) => ({
    padding: `${theme.spacing(3)} 0px`,
    lineHeight: theme.spacing(3),
    width: '50%',
    color: '#fff',
    fontSize: '15px',
    [theme.breakpoints.down('md')]: {
        width: '90%',
        paddingTop: `${theme.spacing(1)}`,
        fontSize: '13px',
    },
    [theme.breakpoints.down('lg')]: {
        paddingTop: `${theme.spacing(2)}`,
        fontSize: '16px',
    },
}));

export const ServiceButton = styled(Button)(({ theme }) => ({
    color: '#fff',
    width: '150px',
    [theme.breakpoints.down('md')]: {
        width: '90%',
        paddingTop: `${theme.spacing(1)}`,
        fontSize: '13px',
    },
}));
