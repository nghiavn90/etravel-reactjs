import React, { useState, useEffect } from 'react';

function CountDown(endDate) {
    const calculateDaysLeft = () => {
        const now = new Date().getTime();
        const distance = new Date(endDate.endDate).getTime() - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));

        if (days <= 0) {
            setCountdown('EXPIRED');
        } else {
            setCountdown(`${days} ngày`);
        }
    };

    const [countdown, setCountdown] = useState('');

    useEffect(() => {
        const interval = setInterval(() => {
            calculateDaysLeft();
        }, 1000);

        return () => clearInterval(interval);
    }, [endDate]);

    return <span>{countdown}</span>;
}

export default CountDown;
