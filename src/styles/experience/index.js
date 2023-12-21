import { Box, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Colors } from '../../theme';

export const ExperienceContainer = styled(Box)(({ theme }) => ({
    width: '80%',
    height: 'auto',
    margin: `0px auto`,
    padding: `${theme.spacing(3)} 0px`,
    justifyContent: 'certer',
    alignContent: 'center',
    position: 'relative',
}));
export const ExperienceItem = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignContent: 'center',
    padding: '20px 5px',
}));
export const ExperienceItemContainer = styled(Box)(({ theme }) => ({
    width: '100%',
    height: '350px',
    justifyContent: 'center',
    alignContent: 'center',
    position: 'relative',
    transform: 'translateY(0)',
    transition: 'transform 0.3s ease-in-out',
    border: `1px solid ${Colors.bg300}`,
    borderRadius: '15px',
    overflow: 'hidden',
    '&:hover': {
        transform: 'translateY(-5%)',
        img: {
            filter: 'blur(2px)',
        },
        '.MuiTypography-h6': {
            transition: `text-shadow 0.3s ease`,
            textShadow: `2px 2px 4px rgba(0, 0, 0, 0.8)`,
        },
    },
}));

export const ExperienceThumbnail = styled(Box)(({ theme }) => ({
    img: {
        width: '100%',
        minHeight: '350px',
        margin: '0px auto',
        objectFit: 'cover',
    },
}));

export const OverLay = styled(Box)(({ theme }) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: `linear-gradient(to top, rgba(0, 0, 0, 0) 0%, rgba(168, 168, 168, 0.7) 100%)`,
}));

export const ExperienceContent = styled(Stack)(({ theme }) => ({
    display: 'flex',
    padding: theme.spacing(1),
    position: 'absolute',
    top: 20,
    left: 10,
    color: '#fff',
    textShadow: `2px 2px 4px rgba(0, 0, 0, 0.5)`,
}));

export const ExperienceFooterContainer = styled(Stack)(() => ({
    display: 'flex',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 20,
    left: 10,
}));
