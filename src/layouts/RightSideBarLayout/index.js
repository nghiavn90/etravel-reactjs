import React from "react";
import Footer from '../components/Footer';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

function RightSideBarLayout({ children }) {
  return (
    <div>
      <Header />
      <div className="container">
        <div className="content">{children}</div>
      </div>
      <Sidebar/>
      <Footer />
    </div>
  );
}

export default RightSideBarLayout;
