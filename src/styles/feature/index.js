import { Box, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Colors } from '../../theme';

export const FeatureBannerContainer = styled(Box)(({ theme }) => ({
    width: '80%',
    height: 'auto',
    margin: `0px auto`,
    padding: `${theme.spacing(3)} 0px`,
    justifyContent: 'certer',
    alignContent: 'center',
    position: 'relative',

    // maxHeight: '100vh', // Đặt giới hạn chiều cao tại đây
    // overflow: 'hidden', // Ẩn phần dư thừa nếu nội dung vượt quá giới hạn chiều cao
    // position: 'relative',
    // padding: '20px 0px',
}));
export const FeatureItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignContent: 'center',
    padding: '20px 5px',
}));
export const FeatureItemContainer = styled(Box)(({ theme }) => ({
    justifyContent: 'center',
    alignContent: 'center',
    cursor: 'pointer',
    transform: 'translateY(0)',
    transition: 'transform 0.3s ease-in-out',
    border: `1px solid ${Colors.bg300}`,
    borderRadius: '15px',
    overflow: 'hidden',
    '&:hover': {
        transform: 'translateY(-5%)',
    },
}));

export const FeatureThumbnail = styled(Box)(({ theme }) => ({
    img: {
        width: '100%',
        height: '150px',
        margin: '0px auto',
        objectFit: 'cover',
    },
}));

export const FeatureContent = styled(Stack)(({ theme }) => ({
    display: 'flex',
    padding: theme.spacing(1),
}));

export const FeatureFooterContainer = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'space-between',
}));
