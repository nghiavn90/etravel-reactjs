import React from 'react';
import { Link } from 'react-router-dom';

import Footer from '../components/Footer';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import routes from '../../configs/routes';

function LeftSidebarLayout({ children }) {
    return (
        <div>
            <Header />
            {/* Breadscrumb Section */}
            <div className="breadcrumb-bar">
                <div className="container">
                    <div className="row align-items-center text-center">
                        <div className="col-md-12 col-12">
                            <h2 className="breadcrumb-title">DANH SÁCH DỊCH VỤ</h2>
                            <nav aria-label="breadcrumb" className="page-breadcrumb">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to={routes.home}>TRANG CHỦ</Link>
                                    </li>
                                </ol>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Breadscrumb Section */}
            <div className="list-content">
                <div className="container">
                    <div className="row">
                        <Sidebar />
                        <div className="col-lg-8">{children}</div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default LeftSidebarLayout;
