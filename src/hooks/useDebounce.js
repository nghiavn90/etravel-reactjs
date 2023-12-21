import { useState, useEffect } from 'react';

const useDebounce = (val, delay) => {
    const [deBounceVal, setDeBounceVal] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
            setDeBounceVal(val);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [val]);
    return deBounceVal;
};

export default useDebounce;
