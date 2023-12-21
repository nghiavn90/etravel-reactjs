//System
import React from 'react';

//Components
import Footer from '../components/Footer';
import Header from '../components/Header';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import MuiBanner from '../../components/MuiBanner';
import VoucherBanner from '../../components/VoucherBanner';
import WhyChoise from '../../components/WhyChoise';
import Feature from '../../components/Feature';
import Recommend from '../../components/Recommend';
import Experience from '../../components/Experience';
import ServiceBlock from '../../components/ServiceBlock';
import BlogSection from '../../components/BlogSection';
import Partner from '../../components/Partner';

function HomeLayout({ children }) {
    return (
        <>
            <Header />
            <MuiBanner />
            <VoucherBanner />
            <WhyChoise />
            <Feature />
            <Recommend />
            <Experience />
            <ServiceBlock />
            <BlogSection />
            <Partner />
            <Footer />
        </>
    );
}

export default HomeLayout;
