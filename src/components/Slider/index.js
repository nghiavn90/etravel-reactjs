import React from 'react';
import { Button } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export const NextArrowButton = (props) => {
    const { onClick } = props;
    return (
        <Button
            onClick={onClick}
            sx={{
                width: '75px',
                height: '75px',
                borderRadius: '50%',
                position: 'absolute',
                left: -60,
                top: '50%',
                transform: `translateY(-50%)`,
                background: '#fff',
                opacity: 0.5,
                zIndex: 30,
            }}
        >
            <ArrowBackIosNewIcon />
        </Button>
    );
};

export const PrevArrowButton = (props) => {
    const { onClick } = props;
    return (
        <Button
            onClick={onClick}
            sx={{
                width: '75px',
                height: '75px',
                borderRadius: '50%',
                position: 'absolute',
                right: -60,
                top: '50%',
                transform: `translateY(-50%)`,
                opacity: 0.5,
                zIndex: 30,
            }}
        >
            <ArrowForwardIosIcon />
        </Button>
    );
};
