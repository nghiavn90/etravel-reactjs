import { Box, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';

export const GridSectionContainer = styled(Grid)(({ theme }) => ({
    margin: '0px auto',
    marginTop: theme.spacing(5),
    justifyContent: 'center',
    alignContent: 'center',
    width: '80%',
}));

export const BlogSectionContainer = styled(Box)(({ theme }) => ({
    width: '95%',
    minHeight: '300px',
    margin: '10px auto',
    padding: '10px',
    border: `1px solid ${theme.palette.primary.main}`,
    borderRadius: '15px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    transition: '.5s',
    img: {
        width: '90px',
        height: '90px',
        marginBottom: '20px',
    },
    h3: {
        fontSize: '20px',
        fontWeight: 500,
    },
    span: {
        textAlign: 'center',
    },
    button: {
        marginTop: '10px',
    },
    '&:hover': {
        boxShadow: `0px 9px 13px 0px rgba(0,0,0,0.1)`,
    },
}));
