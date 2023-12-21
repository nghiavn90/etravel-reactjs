import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

export const StarRating = ({ rating }) => {
    const stars = Array.from({ length: 5 }, (_, index) => (
        <FontAwesomeIcon icon={faStar} key={index} color={index < rating ? 'gold' : 'gray'} />
    ));

    return <>{stars}</>;
};
