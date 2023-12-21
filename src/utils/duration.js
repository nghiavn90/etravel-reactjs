import React from 'react';
import moment from 'moment';

export const Duration = (created_at) => {
    const createdDate = moment(created_at);
    const days = createdDate.days();
    const hours = createdDate.hours();
    const minutes = createdDate.minutes();
    const seconds = createdDate.seconds();

    let result = 'Cách đây ';

    if (days > 0) {
        result += `${days} ngày `;
    }

    if (hours > 0) {
        result += `${hours} giờ `;
    }

    if (minutes > 0) {
        result += `${minutes} phút `;
    }

    if (seconds > 0) {
        result += `${seconds} giây `;
    }

    return <p>{result}</p>;
};
