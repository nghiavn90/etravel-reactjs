const routes = {
    home: '/',
    following: '/following',
    profile: '/:nickname',
    upload: '/upload',
    search: '/search',
    live: '/live',
    home: '/',
    contact: '/contact',
    about: '/about',
    service: '/service',
    blogs: '/blogs',
    blogDetail: '/blogs-detail/:slug',
    detailListing: '/detail-listing/:slug',
    error404: '/404',
    error500: '/500',
    listing: '/listing',
    listingTag: '/listing/tag/:slug',
    login: '/login',
    profile: '/profile/:username',
    register: '/register',
};

export const BASE_BE_URL = 'http://127.0.0.1:8000/';

export const BASE_IMG_URL = 'https://res.cloudinary.com/dpm5jmfjy/';

export default routes;
