// htmlUtils.js
import React from 'react';

export const renderHTML = (htmlString) => {
    return { __html: htmlString };
};

export const HTMLRenderer = ({ htmlString }) => {
    return <div dangerouslySetInnerHTML={renderHTML(htmlString)} />;
};
