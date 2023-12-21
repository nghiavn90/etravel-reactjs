//System
import { Fragment } from 'react';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './hooks/scrollToTop';
//Fonts
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

//Components
import { publicRoutes } from './routes';
import { DefaultLayout, RightSideBarLayout, LeftSidebarLayout, HomeLayout } from './layouts';
import { Box } from '@mui/material';
import theme from './theme';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

function App() {
    return (
        <>
            <Box sx={{ width: '100%' }}>
                <Router>
                    <ScrollToTop>
                        <Routes>
                            {publicRoutes.map((route, index) => {
                                const Page = route.component;
                                let Layout = Fragment;
                                if (route.layout === HomeLayout) {
                                    Layout = HomeLayout;
                                } else if (route.layout === RightSideBarLayout) {
                                    Layout = RightSideBarLayout;
                                } else if (route.layout === LeftSidebarLayout) {
                                    Layout = LeftSidebarLayout;
                                } else {
                                    Layout = DefaultLayout;
                                }
                                return (
                                    <Route
                                        key={index}
                                        path={route.path}
                                        element={
                                            <Layout>
                                                <Page />
                                            </Layout>
                                        }
                                    />
                                );
                            })}
                        </Routes>
                    </ScrollToTop>
                </Router>
            </Box>
        </>
    );
}

export default App;
