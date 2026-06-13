import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthenticatedUserRouters, AuthenticatedAdminRouters } from "../../constants/routes";
import { toggleSideMenu, closeSideMenu } from "../../redux/slices/sideMenuSlice";
import { MainContent } from "../../constants/mainContent";
import useLogout from "../../hooks/useLogout";
import {
  RiHome7Fill, RiTeamFill, RiMoneyDollarCircleFill,
  RiWallet3Fill, RiRobot2Fill, RiCustomerService2Fill,
} from "react-icons/ri";
import {
  MdKeyboardArrowRight, MdKeyboardArrowDown, MdOutlineLogout,
  MdManageAccounts, MdPendingActions, MdCheckCircle, MdCancel,
  MdSupportAgent, MdAdminPanelSettings,
} from "react-icons/md";
import {
  FaUsers, FaUserCheck, FaUserTimes, FaMoneyBillWave,
  FaChartLine, FaAngleDoubleLeft, FaAngleDoubleRight,
} from "react-icons/fa";
import { BsCashCoin, BsGraphUpArrow } from "react-icons/bs";
import { GiTrophy } from "react-icons/gi";
import { IoTicketOutline } from "react-icons/io5";

const SideBar = () => {
  const dispatch = useDispatch();
  const sideToggle = useSelector((state) => state.sideMenuSlice.open);
  const role = useSelector((state) => state?.isLoggedUser?.role);
  const user = useSelector((state) => state?.isLoggedUser?.data);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { logout } = useLogout();

  const isAdmin = role && ["ADMIN", "SUPER-ADMIN", "MANAGER", "STAFF"].includes(role);
  const isSmallScreen = () => window.innerWidth <= 1024;

  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    if (isSmallScreen()) dispatch(closeSideMenu());
    const handleResize = () => { if (isSmallScreen()) dispatch(closeSideMenu()); };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  const toggleMenu = (key) =>
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));

  // ── USER NAV ──────────────────────────────────────────────
  const userNav = [
    { label: "Dashboard", icon: <RiHome7Fill size={18} />, route: AuthenticatedUserRouters.DASHBOARD },
    {
      label: "My Team", icon: <RiTeamFill size={18} />, key: "team",
      children: [
        { label: "Direct Referrals", route: AuthenticatedUserRouters.MY_REFERRALS },
        { label: "My Team", route: AuthenticatedUserRouters.MY_TEAM },
        { label: "All Downline", route: AuthenticatedUserRouters.MY_ALL_TEAM },
      ],
    },
    {
      label: "Investments", icon: <FaChartLine size={16} />, key: "invest",
      children: [
        { label: "Invest Now", route: AuthenticatedUserRouters.INVEST },
        { label: "Investment History", route: AuthenticatedUserRouters.INVESTMENT_HISTORY },
        { label: "Investment Report", route: AuthenticatedUserRouters.INVESTMENT_REPORT },
      ],
    },
    {
      label: "AI Agents", icon: <RiRobot2Fill size={18} />, key: "ai",
      children: [
        { label: "Portfolio Activation", route: AuthenticatedUserRouters.BUY_AI_AGENT },
        { label: "My Portfolio", route: AuthenticatedUserRouters.MY_AI_AGENTS },
        { label: "Portfolio Activation History", route: AuthenticatedUserRouters.AI_AGENT_PURCHASE_HISTORY },
      ],
    },
    {
      label: "Income", icon: <BsGraphUpArrow size={16} />, key: "income",
      children: [
        { label: "My Earnings", route: AuthenticatedUserRouters.MY_EARNING },
        { label: "Income History", route: AuthenticatedUserRouters.INCOME_HISTORY },
        { label: "Partner Acquisition Incentive", route: AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY },
        { label: "Portfolio Performance Revenue Share", route: AuthenticatedUserRouters.LEVEL_INCOME_HISTORY },
        { label: "Target Performance Range", route: AuthenticatedUserRouters.TRADING_INCOME_HISTORY },
        { label: "Team Bonus", route: AuthenticatedUserRouters.TEAM_BONUS_HISTORY },
        { label: "Royalty Income", route: AuthenticatedUserRouters.ROYALTY_INCOME_HISTORY },
        { label: "Salary Income", route: AuthenticatedUserRouters.SALARY_INCOME_HISTORY },
      ],
    },
    {
      label: "Wallets", icon: <RiWallet3Fill size={18} />, key: "wallet",
      children: [
        { label: "Trading Profit Wallet", route: AuthenticatedUserRouters.TRADING_PROFIT_WALLET },
        { label: "Salary Wallet", route: AuthenticatedUserRouters.SALARY_WALLET },
        { label: "Deposit Wallet", route: AuthenticatedUserRouters.REQUEST_DEPOSIT },
        { label: "Deposit History", route: AuthenticatedUserRouters.DEPOSIT_WALLET_HISTORY },
      ],
    },
    {
      label: "Transactions", icon: <RiMoneyDollarCircleFill size={18} />, key: "txn",
      children: [
        { label: "All Transactions", route: AuthenticatedUserRouters.TRANSACTIONS },
        { label: "Withdrawal History", route: AuthenticatedUserRouters.WITHDRAWAL_HISTORY },
        { label: "Fund Transfer", route: AuthenticatedUserRouters.USER_FUND_TRANSFER },
        { label: "Fund Transfer History", route: AuthenticatedUserRouters.USER_FUND_TRANSFER_HISTORY },
      ],
    },
    { label: "Withdraw", icon: <BsCashCoin size={16} />, route: AuthenticatedUserRouters.WITHDRAW },
    {
      label: "Support", icon: <RiCustomerService2Fill size={18} />, key: "support",
      children: [
        { label: "Raise Ticket", route: AuthenticatedUserRouters.RAISE_TICKET },
        { label: "Ticket History", route: AuthenticatedUserRouters.RAISE_TICKET_HISTORY },
      ],
    },
    { label: "Profile", icon: <MdManageAccounts size={18} />, route: AuthenticatedUserRouters.PROFILE },
  ];

  // ── ADMIN NAV ─────────────────────────────────────────────
  const adminNav = [
    { label: "Dashboard", icon: <RiHome7Fill size={18} />, route: AuthenticatedAdminRouters.ADMIN_DASHBOARD },
    {
      label: "Users", icon: <FaUsers size={16} />, key: "users",
      children: [
        { label: "All Users", route: AuthenticatedAdminRouters.ALL_USERS },
        { label: "Active Users", route: AuthenticatedAdminRouters.ACTIVE_USERS },
        { label: "Inactive Users", route: AuthenticatedAdminRouters.INACTIVE_USERS },
      ],
    },
    {
      label: "Withdrawals", icon: <FaMoneyBillWave size={16} />, key: "withdraw",
      children: [
        { label: "Pending Requests", route: AuthenticatedAdminRouters.WITHDRAWAL_REQUEST },
        { label: "Approved", route: AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST },
        { label: "Rejected", route: AuthenticatedAdminRouters.REJECTED_WITHDRAWAL_REQUEST },
      ],
    },
    {
      label: "Fund Management", icon: <BsCashCoin size={16} />, key: "fund",
      children: [
        { label: "Add Fund", route: AuthenticatedAdminRouters.ADD_FUND },
        { label: "Fund Requests", route: AuthenticatedAdminRouters.USER_ADD_FUND_REQUEST },
        { label: "Accepted Funds", route: AuthenticatedAdminRouters.USER_FUND_ACCEPTED },
        { label: "Rejected Funds", route: AuthenticatedAdminRouters.USER_FUND_REJECTED },
        { label: "Fund History", route: AuthenticatedAdminRouters.ADD_FUND_HISTORY },
      ],
    },
    {
      label: "Income Reports", icon: <BsGraphUpArrow size={16} />, key: "income",
      children: [
        { label: "Income History", route: AuthenticatedAdminRouters.INCOME_HISTORY },
        { label: "Partner Acquisition Incentive", route: AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY },
        { label: "Portfolio Performance Revenue Share", route: AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY },
        { label: "Trading Profit", route: AuthenticatedAdminRouters.TRADING_PROFIT_HISTORY },
        { label: "Team Bonus", route: AuthenticatedAdminRouters.TEAM_BONUS_HISTORY },
        { label: "Royalty Income", route: AuthenticatedAdminRouters.ROYALTY_INCOME_HISTORY },
        { label: "Salary Income", route: AuthenticatedAdminRouters.SALARY_INCOME_HISTORY },
        { label: "Override Income", route: AuthenticatedAdminRouters.OVERRIDE_INCOME_HISTORY },
        { label: "BDF History", route: AuthenticatedAdminRouters.BDF_HISTORY },
      ],
    },
    { label: "Transactions", icon: <RiMoneyDollarCircleFill size={18} />, route: AuthenticatedAdminRouters.TOTAL_TRANSACTIONS },
    { label: "Trading List", icon: <FaChartLine size={16} />, route: AuthenticatedAdminRouters.TRADING_LIST },
    { label: "Manage Packages", icon: <MdAdminPanelSettings size={18} />, route: AuthenticatedAdminRouters.MANAGE_PACKAGES },
    { label: "Rank & Reward", icon: <GiTrophy size={16} />, route: AuthenticatedAdminRouters.MANAGE_RANK_AND_REWARD },
    {
      label: "Support Tickets", icon: <IoTicketOutline size={18} />, key: "tickets",
      children: [
        { label: "Pending Tickets", route: AuthenticatedAdminRouters.PENDING_TICKETS },
        { label: "Closed Tickets", route: AuthenticatedAdminRouters.CLOSED_TICKETS },
      ],
    },
    { label: "Change Password", icon: <MdManageAccounts size={18} />, route: AuthenticatedAdminRouters.CHANGE_PASSWORD },
  ];

  const navItems = isAdmin ? adminNav : userNav;

  const NavItem = ({ icon, label, route, onClick }) => {
    const active = pathname === route;
    return (
      <div
        onClick={() => {
          if (onClick) onClick();
          if (route) navigate(route);
          if (isSmallScreen()) dispatch(closeSideMenu());
        }}
        className={`ms-nav-item ${active ? "ms-nav-active" : ""}`}
        title={!sideToggle ? label : ""}
      >
        <span className={`ms-nav-icon ${active ? "ms-nav-icon-active" : ""}`}>{icon}</span>
        {sideToggle && <span className="ms-nav-label">{label}</span>}
        {active && sideToggle && <span className="ms-nav-dot" />}
      </div>
    );
  };

  const DropdownItem = ({ icon, label, menuKey, children }) => {
    const isOpen = openMenus[menuKey];
    const isChildActive = children.some((c) => pathname === c.route);
    return (
      <div>
        <div
          onClick={() => {
            if (!sideToggle && !isSmallScreen()) {
              dispatch(toggleSideMenu());
              setOpenMenus((p) => ({ ...p, [menuKey]: true }));
            } else {
              toggleMenu(menuKey);
            }
          }}
          className={`ms-nav-item ${isChildActive ? "ms-nav-active" : ""}`}
          title={!sideToggle ? label : ""}
        >
          <span className={`ms-nav-icon ${isChildActive ? "ms-nav-icon-active" : ""}`}>{icon}</span>
          {sideToggle && (
            <>
              <span className="ms-nav-label flex-1">{label}</span>
              <span className="ms-nav-arrow">
                {isOpen ? <MdKeyboardArrowDown size={16} /> : <MdKeyboardArrowRight size={16} />}
              </span>
            </>
          )}
        </div>
        {isOpen && sideToggle && (
          <div className="ms-submenu">
            {children.map((child) => {
              const active = pathname === child.route;
              return (
                <div
                  key={child.route}
                  onClick={() => {
                    navigate(child.route);
                    if (isSmallScreen()) dispatch(closeSideMenu());
                  }}
                  className={`ms-submenu-item ${active ? "ms-submenu-active" : ""}`}
                >
                  <span className="ms-submenu-dot" />
                  {child.label}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {sideToggle && isSmallScreen() && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => dispatch(closeSideMenu())}
        />
      )}

      <aside className={`ms-sidebar ${sideToggle ? "ms-sidebar-open" : "ms-sidebar-collapsed"}`}>
        {/* Top hairline */}
        <span className="ms-sidebar-hairline" />

        {/* Brand */}
        <div className="ms-sidebar-brand">
          <div
            className="ms-brand-logo"
            onClick={() => navigate(isAdmin ? AuthenticatedAdminRouters.ADMIN_DASHBOARD : AuthenticatedUserRouters.DASHBOARD)}
          >
            <span className="ms-brand-ring" />
            <img src={MainContent.appLogo} alt="MetaSynexa" className="ms-brand-img" />
          </div>
          {sideToggle && (
            <div className="ms-brand-text">
              <span className="ms-brand-name">MetaSynexa</span>
              <span className="ms-brand-tag">{isAdmin ? "ADMIN PANEL" : "USER PANEL"}</span>
            </div>
          )}
          <button
            className="ms-toggle-btn"
            onClick={() => dispatch(toggleSideMenu())}
            title={sideToggle ? "Collapse" : "Expand"}
          >
            {sideToggle ? <FaAngleDoubleLeft size={14} /> : <FaAngleDoubleRight size={14} />}
          </button>
        </div>

        {/* User info strip */}
        {sideToggle && (
          <div className="ms-user-strip">
            <div className="ms-user-avatar">
              {user?.username?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="ms-user-info">
              <p className="ms-user-name">{user?.username || "User"}</p>
              <p className="ms-user-id">{user?.id || ""}</p>
            </div>
            <span className="ms-user-badge">{isAdmin ? "Admin" : "Member"}</span>
          </div>
        )}

        {/* Divider */}
        <span className="ms-divider" />

        {/* Navigation */}
        <nav className="ms-nav">
          {navItems.map((item) =>
            item.children ? (
              <DropdownItem key={item.key} {...item} menuKey={item.key} />
            ) : (
              <NavItem key={item.route} {...item} />
            )
          )}
        </nav>

        {/* Divider */}
        <span className="ms-divider" />

        {/* Logout */}
        <div className="ms-logout" onClick={() => logout()} title={!sideToggle ? "Logout" : ""}>
          <span className="ms-nav-icon ms-logout-icon"><MdOutlineLogout size={18} /></span>
          {sideToggle && <span className="ms-nav-label">Logout</span>}
        </div>
      </aside>

      <style>{`
        @property --ms-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
        @keyframes msSpin { to { --ms-a: 360deg; } }
        @keyframes msPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(.8)} }

        .ms-sidebar {
          position: fixed; top: 0; left: 0; height: 100vh; z-index: 50;
          display: flex; flex-direction: column;
          background: linear-gradient(180deg, #020B1E 0%, #061325 60%, #020B1E 100%);
          border-right: 1px solid rgba(212,175,55,.18);
          box-shadow: 4px 0 32px rgba(0,8,20,.55), inset -1px 0 0 rgba(212,175,55,.08);
          transition: width .3s cubic-bezier(.65,0,.35,1);
          overflow: hidden;
          font-family: 'Outfit', 'Poppins', sans-serif;
        }
        .ms-sidebar-open { width: 260px; }
        .ms-sidebar-collapsed { width: 68px; }
        @media (max-width: 1024px) {
          .ms-sidebar-collapsed { transform: translateX(-100%); width: 260px; }
          .ms-sidebar-open { transform: translateX(0); width: 260px; z-index: 50; }
        }

        .ms-sidebar-hairline {
          display: block; height: 2px; flex-shrink: 0;
          background: linear-gradient(90deg, transparent, #D4AF37 30%, #00BFFF 70%, transparent);
        }

        /* Brand */
        .ms-sidebar-brand {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 12px 12px;
          border-bottom: 1px solid rgba(212,175,55,.1);
          flex-shrink: 0; min-height: 68px;
          position: relative;
        }
        .ms-brand-logo {
          position: relative; width: 40px; height: 40px; flex-shrink: 0;
          cursor: pointer; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .ms-brand-ring {
          position: absolute; inset: -2px; border-radius: 50%;
          background: conic-gradient(from var(--ms-a),
            transparent 0deg, rgba(212,175,55,.9) 60deg,
            rgba(0,191,255,.7) 160deg, transparent 240deg);
          animation: msSpin 4s linear infinite;
          mask: radial-gradient(circle, transparent 58%, black 60%);
          -webkit-mask: radial-gradient(circle, transparent 58%, black 60%);
        }
        .ms-brand-img {
          position: relative; z-index: 1;
          width: 32px; height: 32px; border-radius: 50%;
          object-fit: contain;
          background: rgba(6,19,37,.9);
          border: 1px solid rgba(212,175,55,.4);
        }
        .ms-brand-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
        .ms-brand-name {
          font-family: 'Playfair Display', Georgia, serif; font-weight: 700;
          font-size: .88rem; line-height: 1.1;
          background: linear-gradient(135deg, #f0ead8 0%, #F4C542 55%, #f0ead8 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .ms-brand-tag {
          font-size: .48rem; letter-spacing: .28em;
          color: rgba(0,191,255,.65); text-transform: uppercase;
          font-family: 'DM Mono', monospace; margin-top: 3px;
        }
        .ms-toggle-btn {
          margin-left: auto; flex-shrink: 0;
          width: 26px; height: 26px; border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(212,175,55,.08); border: 1px solid rgba(212,175,55,.22);
          color: rgba(212,175,55,.8); cursor: pointer;
          transition: all .25s ease;
        }
        .ms-toggle-btn:hover { background: rgba(212,175,55,.18); color: #F4C542; }

        /* User strip */
        .ms-user-strip {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 14px;
          background: rgba(212,175,55,.04);
          border-bottom: 1px solid rgba(212,175,55,.08);
          flex-shrink: 0;
        }
        .ms-user-avatar {
          width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
          background: linear-gradient(135deg, #D4AF37, #00BFFF);
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: .85rem; color: #020B1E;
        }
        .ms-user-info { flex: 1; min-width: 0; }
        .ms-user-name {
          font-size: .75rem; font-weight: 600; color: #f0ead8;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
          text-transform: capitalize;
        }
        .ms-user-id {
          font-size: .6rem; color: rgba(0,191,255,.6);
          font-family: 'DM Mono', monospace;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .ms-user-badge {
          font-size: .5rem; letter-spacing: .14em; text-transform: uppercase;
          padding: 2px 7px; border-radius: 999px;
          background: rgba(212,175,55,.12); border: 1px solid rgba(212,175,55,.3);
          color: #D4AF37; flex-shrink: 0;
        }

        /* Divider */
        .ms-divider {
          display: block; height: 1px; flex-shrink: 0; margin: 4px 0;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.2), transparent);
        }

        /* Nav */
        .ms-nav {
          flex: 1; overflow-y: auto; overflow-x: hidden;
          padding: 6px 0; display: flex; flex-direction: column; gap: 1px;
        }
        .ms-nav::-webkit-scrollbar { width: 3px; }
        .ms-nav::-webkit-scrollbar-track { background: transparent; }
        .ms-nav::-webkit-scrollbar-thumb { background: rgba(212,175,55,.25); border-radius: 2px; }

        .ms-nav-item {
          display: flex; align-items: center; gap: 10px;
          padding: 9px 14px; margin: 0 6px; border-radius: 8px;
          cursor: pointer; position: relative;
          color: rgba(240,234,216,.65);
          transition: all .22s ease;
          border: 1px solid transparent;
        }
        .ms-nav-item:hover {
          color: #f0ead8;
          background: rgba(212,175,55,.07);
          border-color: rgba(212,175,55,.14);
        }
        .ms-nav-active {
          color: #F4C542 !important;
          background: linear-gradient(135deg, rgba(212,175,55,.14), rgba(0,191,255,.06)) !important;
          border-color: rgba(212,175,55,.28) !important;
          box-shadow: 0 2px 12px rgba(212,175,55,.12), inset 0 1px 0 rgba(255,255,255,.04);
        }
        .ms-nav-icon {
          width: 32px; height: 32px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          border-radius: 7px;
          background: rgba(212,175,55,.06);
          border: 1px solid rgba(212,175,55,.12);
          color: rgba(212,175,55,.7);
          transition: all .22s ease;
        }
        .ms-nav-item:hover .ms-nav-icon { background: rgba(212,175,55,.14); color: #F4C542; border-color: rgba(212,175,55,.3); }
        .ms-nav-icon-active { background: rgba(212,175,55,.18) !important; color: #F4C542 !important; border-color: rgba(212,175,55,.4) !important; }
        .ms-nav-label { font-size: .72rem; font-weight: 500; letter-spacing: .04em; white-space: nowrap; flex: 1; }
        .ms-nav-arrow { color: rgba(212,175,55,.5); flex-shrink: 0; }
        .ms-nav-dot {
          width: 5px; height: 5px; border-radius: 50%;
          background: #00BFFF; flex-shrink: 0;
          box-shadow: 0 0 6px #00BFFF;
          animation: msPulse 2s ease-in-out infinite;
        }

        /* Submenu */
        .ms-submenu {
          margin: 2px 6px 2px 20px;
          padding: 4px 0;
          border-left: 1px solid rgba(212,175,55,.18);
          display: flex; flex-direction: column; gap: 1px;
        }
        .ms-submenu-item {
          display: flex; align-items: center; gap: 8px;
          padding: 7px 12px; border-radius: 6px;
          font-size: .68rem; font-weight: 400; letter-spacing: .03em;
          color: rgba(240,234,216,.55); cursor: pointer;
          transition: all .2s ease;
        }
        .ms-submenu-item:hover { color: #f0ead8; background: rgba(212,175,55,.06); }
        .ms-submenu-active { color: #00BFFF !important; font-weight: 600; }
        .ms-submenu-dot {
          width: 4px; height: 4px; border-radius: 50%; flex-shrink: 0;
          background: rgba(212,175,55,.4);
          transition: background .2s ease;
        }
        .ms-submenu-active .ms-submenu-dot { background: #00BFFF; box-shadow: 0 0 5px #00BFFF; }

        /* Logout */
        .ms-logout {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 14px; margin: 4px 6px 10px;
          border-radius: 8px; cursor: pointer;
          color: rgba(239,68,68,.7);
          border: 1px solid rgba(239,68,68,.12);
          background: rgba(239,68,68,.04);
          transition: all .22s ease; flex-shrink: 0;
        }
        .ms-logout:hover { color: #ef4444; background: rgba(239,68,68,.1); border-color: rgba(239,68,68,.3); }
        .ms-logout-icon { background: rgba(239,68,68,.08) !important; border-color: rgba(239,68,68,.2) !important; color: rgba(239,68,68,.8) !important; }
        .ms-logout:hover .ms-logout-icon { background: rgba(239,68,68,.18) !important; color: #ef4444 !important; }
      `}</style>
    </>
  );
};

export default SideBar;
