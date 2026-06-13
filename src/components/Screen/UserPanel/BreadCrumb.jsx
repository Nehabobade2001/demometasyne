import React from 'react';
import { useLocation } from 'react-router-dom';
import { MainContent } from '../../../constants/mainContent';
import { RiHome4Fill } from 'react-icons/ri';
import { MdKeyboardArrowRight } from 'react-icons/md';

const Breadcrumb = () => {
  const location = useLocation();

  const generateBreadcrumb = () => {
    const pathnames = location.pathname.split('/').filter(x => x);
    if (pathnames.length === 0) return MainContent.appName;
    const currentPage = pathnames[pathnames.length - 1];
    const pageNameMap = { 'level-income-history': 'Portfolio Performance Revenue Share History' };
    if (pageNameMap[currentPage]) return pageNameMap[currentPage];
    return currentPage.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const isHome = location.pathname === '/';

  return (
    <div className="flex items-center gap-2 mb-3 py-1">
      <RiHome4Fill size={14} style={{ color: "rgba(212,175,55,.5)", flexShrink: 0 }} />
      <span className="text-sm" style={{ color: "rgba(240,234,216,.4)" }}>Dashboard</span>
      {!isHome && (
        <>
          <MdKeyboardArrowRight size={14} style={{ color: "rgba(212,175,55,.3)", flexShrink: 0 }} />
          <span className="text-sm font-medium" style={{ color: "rgba(212,175,55,.85)" }}>
            {generateBreadcrumb()}
          </span>
        </>
      )}
    </div>
  );
};

export default Breadcrumb;
