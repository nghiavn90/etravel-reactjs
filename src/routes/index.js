//System Config
import config from '../configs';

// Layouts
import { HeaderOnly, HomeLayout, LeftSidebarLayout, RightSideBarLayout } from '../layouts';

// Pages
import Home from '../pages/Home';
import Contact from '../pages/Contact';
import About from '../pages/About';
import Service from '../pages/Service';
import Blogs from '../pages/Blogs';
import BlogDetail from '../pages/BlogDetail';
import DetailListing from '../pages/DetailListing';
import Error404 from '../pages/Error404';
import Error500 from '../pages/Error500';
import Listing from '../pages/Listing';
import ListingTag from '../pages/Listing';
import Login from '../pages/Login';
import Profile from '../pages/Profile';
import Register from '../pages/Register';

// Public routes
const publicRoutes = [
    { path: config.routes.home, component: Home, layout: HomeLayout },
    { path: config.routes.contact, component: Contact },
    { path: config.routes.about, component: About },
    { path: config.routes.service, component: Service },
    { path: config.routes.blogs, component: Blogs, layout: RightSideBarLayout },
    { path: config.routes.blogDetail, component: BlogDetail },
    { path: config.routes.detailListing, component: DetailListing },
    { path: config.routes.error404, component: Error404 },
    { path: config.routes.error500, component: Error500 },
    { path: config.routes.listing, component: Listing, layout: LeftSidebarLayout },
    { path: config.routes.listingTag, component: ListingTag, layout: LeftSidebarLayout },
    { path: config.routes.login, component: Login },
    { path: config.routes.profile, component: Profile },
    { path: config.routes.register, component: Register },
];

const privateRoutes = [];

export { publicRoutes, privateRoutes };
