function formatDate(inputDateString) {
    const dateObject = new Date(inputDateString);
    const defaultOptions = { year: 'numeric', month: '2-digit', day: '2-digit' };
    const mergedOptions = { ...defaultOptions };

    return new Intl.DateTimeFormat('vi-VN', mergedOptions).format(dateObject);
}

export default formatDate;
