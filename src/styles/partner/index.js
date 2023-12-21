import { ImageListItem } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ImageLogoItem = styled(ImageListItem)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    '.MuiImageListItem-img': {
        width: '50%',
        height: 'auto',
        objectFit: 'contain',
    },
}));
