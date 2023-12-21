import { Box, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

export const CarouselContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    margin: 'auto',
    marginTop: theme.spacing(2),
    maxHeight: '90vh', // Đặt giới hạn chiều cao tại đây
    overflow: 'hidden', // Ẩn phần dư thừa nếu nội dung vượt quá giới hạn chiều cao
}));

export const CarouselItem = styled(Paper)(({ theme }) => ({
    width: '100%',
    position: 'relative',
    img: {
        width: '100%',
        height: 'auto',
        objectFit: 'cover',
    },
}));
export const CarouselContentItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignContent: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: '30%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '50%',
    height: '30vh',

    [theme.breakpoints.down('md')]: {
        top: '50%',
        left: '50%',
        width: '70%',
        height: '20vh',
        transform: 'translate(-50%, -50%)',
    },
    background: 'rgba(255, 255, 255, 0.5)',
}));
