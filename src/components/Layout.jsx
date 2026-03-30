import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

const Layout = ({ headerProps }) => {
  return (
    <div className="app-container">
      {/* Header и Footer теперь определены в одном месте */}
      <Header {...headerProps} />
      
      <main>
        {/* Outlet — это место, где будут рендериться компоненты конкретных страниц */}
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;