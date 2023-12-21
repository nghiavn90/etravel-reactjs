import { Box, List, ListItem, ListItemAvatar, ListItemText, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

export const RecommendContainer = styled(Box)(({ theme }) => ({
    width: '80%',
    height: 'auto',
    margin: `0px auto`,
    padding: `${theme.spacing(3)} 0px`,
    justifyContent: 'certer',
    alignContent: 'center',

    // maxHeight: '100vh', // Đặt giới hạn chiều cao tại đây
    // overflow: 'hidden', // Ẩn phần dư thừa nếu nội dung vượt quá giới hạn chiều cao
    // position: 'relative',
    // padding: '20px 0px',
}));
export const RecommendItem = styled(Box)(({ theme }) => ({
    margin: '0px auto',
    width: '100%',
    maxWidth: 360,
    padding: '10px 0px',
    border: `1px solid ${theme.palette.primary.main}`,
    borderRadius: '15px',
}));

export const RecommendList = styled(List)(({ theme }) => ({}));

export const RecommendItemListContainer = styled(ListItem)(({ theme }) => ({}));

export const RecommendItemListThumbnail = styled(ListItemAvatar)(({ theme }) => ({}));

export const RecommendItemListContent = styled(ListItemText)(({ theme }) => ({}));

export const RecommendFooterContainer = styled(Box)(() => ({}));
