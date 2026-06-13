import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Screen/UserPanel/Sidebar';
import Header3 from '../../components/Screen/UserPanel/Header3';
import Breadcrumb from '../../components/Screen/UserPanel/BreadCrumb';

const DashboardLayout2 = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at top, #0b1329 0%, #060c1c 45%, #030712 100%)",
      }}
    >

      {/* Subtle grid background */}
      <div className="fixed inset-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(212,175,55,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,191,255,.02) 1px,transparent 1px)",
        backgroundSize: "48px 48px",
        zIndex: 0,
      }} />

      {/* Faint constellation / network overlay */}
      <svg
        aria-hidden
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0, opacity: 0.18 }}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="ds-node" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4C542" stopOpacity=".9" />
            <stop offset="100%" stopColor="#F4C542" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ds-node-c" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00BFFF" stopOpacity=".8" />
            <stop offset="100%" stopColor="#00BFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* connection lines */}
        <g stroke="#C4A46A" strokeWidth=".5" fill="none" opacity=".55">
          <path d="M120 140 L320 220 L540 110 L780 260 L1020 150 L1280 230" />
          <path d="M80 460 L290 380 L520 510 L760 420 L990 540 L1240 470" />
          <path d="M160 760 L380 680 L600 820 L840 700 L1080 790 L1320 720" />
          <path d="M320 220 L290 380" />
          <path d="M540 110 L520 510" />
          <path d="M780 260 L760 420 L840 700" />
          <path d="M1020 150 L990 540 L1080 790" />
          <path d="M1280 230 L1240 470 L1320 720" />
        </g>
        {/* gold nodes */}
        {[
          [120,140],[540,110],[1020,150],[1280,230],
          [290,380],[760,420],[1240,470],
          [380,680],[840,700],[1320,720],
        ].map(([x,y],i)=>(
          <circle key={`g${i}`} cx={x} cy={y} r="3.6" fill="url(#ds-node)" />
        ))}
        {/* cyan accent nodes */}
        {[[320,220],[780,260],[520,510],[990,540],[600,820],[1080,790]].map(([x,y],i)=>(
          <circle key={`c${i}`} cx={x} cy={y} r="3" fill="url(#ds-node-c)" />
        ))}
      </svg>

      {/* soft ambient orbs */}
      <div className="fixed pointer-events-none" style={{
        top: "-10%", left: "20%", width: 520, height: 520, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212,175,55,.07), transparent 70%)",
        filter: "blur(70px)", zIndex: 0,
      }} />
      <div className="fixed pointer-events-none" style={{
        bottom: "-15%", right: "10%", width: 580, height: 580, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,191,255,.05), transparent 70%)",
        filter: "blur(70px)", zIndex: 0,
      }} />

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ background: "rgba(0,8,20,.65)", backdropFilter: "blur(4px)" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <div className="px-3 sm:px-4 md:px-5">
          <Header3 onMenuClick={() => setSidebarOpen(true)} />
          <Breadcrumb />
        </div>

        <div className="flex-1 overflow-y-auto px-3 sm:px-4 md:px-5 pb-6 hide-scrollbar">
          <Outlet />
        </div>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { width: 4px; }
        .hide-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .hide-scrollbar::-webkit-scrollbar-thumb { background: rgba(212,175,55,.2); border-radius: 2px; }
        .hide-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(212,175,55,.4); }
      `}</style>
    </div>
  );
};

export default DashboardLayout2;
