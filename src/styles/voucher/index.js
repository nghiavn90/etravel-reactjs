import { Box, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const VoucherBannerContainer = styled(Box)(({ theme }) => ({
    width: '80%',
    height: '100%',
    margin: `0px auto`,
    padding: `${theme.spacing(3)} 0px`,
    justifyContent: 'certer',
    alignContent: 'center',
    // maxHeight: '100vh', // Đặt giới hạn chiều cao tại đây
    // overflow: 'hidden', // Ẩn phần dư thừa nếu nội dung vượt quá giới hạn chiều cao
    position: 'relative',
    // padding: '20px 0px',
}));
export const VoucherItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    // position: 'relative',
    justifyContent: 'center',
    alignContent: 'center',
    marginTop: '15px',
    padding: `0px ${theme.spacing(2)}`,
    cursor: 'pointer',
    transform: 'translateY(0)',
    transition: 'transform 0.3s ease-in-out',
    '&:hover': {
        transform: 'translateY(-5%)',
    },
}));

export const VoucherThumbnail = styled(Box)(({ theme }) => ({
    img: {
        width: '100%',
        height: '150px',
        margin: '0px auto',
        objectFit: 'cover',
        borderRadius: '15px',
    },
}));

export const VoucherContent = styled(Stack)(({ theme }) => ({
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    opacity: 0,
    transition: 'opacity 0.3s ease-in-out',
}));

export const VoucherFooterContainer = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'space-between',
}));
