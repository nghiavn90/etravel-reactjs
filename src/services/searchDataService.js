import * as request from '../utils/request';

export const searching = async (query = 'null', page = 1) => {
    try {
        const res = await request.get('search/', {
            params: {
                query,
                page,
            },
        });
        return res;
    } catch (error) {
        console.log(error);
    }
};
