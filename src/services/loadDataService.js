import * as request from '../utils/request';

export const tags = async (page) => {
    try {
        const res = await request.get('tags/', {
            params: {
                page,
            },
        });
        return res.results;
    } catch (error) {
        console.log(error);
    }
};

export const feature = async (category, page) => {
    try {
        const res = await request.get(`listproduct/${category}/`, {
            params: {
                page,
            },
        });
        return res.results;
    } catch (error) {
        console.log(error);
    }
};

export const service = async (title, page) => {
    try {
        const res = await request.get(`listproduct/service/${title}`, {
            params: {
                page,
            },
        });
        return res.results;
    } catch (error) {
        console.log(error);
    }
};
export const serviceTitle = async (page) => {
    try {
        const res = await request.get(`services/`, {
            params: {
                page,
            },
        });
        return res.results;
    } catch (error) {
        console.log(error);
    }
};

export const product = async (slug, page) => {
    try {
        const res = await request.get(`product/${slug}`, {
            params: {
                page,
            },
        });
        return res;
    } catch (error) {
        console.log(error);
    }
};
