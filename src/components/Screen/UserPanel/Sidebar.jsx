/* eslint-disable react/prop-types */
import { NavLink as RouterNavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AuthenticatedAdminRouters, AuthenticatedUserRouters } from "../../../constants/routes";
import { MainContent } from "../../../constants/mainContent";
import { useState } from "react";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import useLogout from "../../../hooks/useLogout";
import { LogOut, X } from "lucide-react";
import BrandLogo from "../../UI/BrandLogo";

/* ── Single nav link ── */
const NavLink = ({ to, icon, text, onClose, isSubmenu = false }) => (
  <RouterNavLink
    to={to}
    end={to === AuthenticatedUserRouters.DASHBOARD || to === AuthenticatedAdminRouters.ADMIN_DASHBOARD}
    onClick={onClose}
    className={({ isActive }) =>
      `group/nav flex items-center gap-3 px-3.5 py-2.5 rounded-xl relative transition-all duration-200 text-[13px] font-medium
      ${isSubmenu ? "pl-8 py-2" : ""}
      ${isActive
        ? "text-[#FFF6D2]"
        : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.03]"
      }`
    }
    style={({ isActive }) =>
      isActive
        ? {
            background:
              "linear-gradient(90deg, rgba(212,175,55,.14) 0%, rgba(212,175,55,.06) 55%, rgba(0,191,255,.04) 100%)",
            boxShadow:
              "inset 0 0 0 1px rgba(212,175,55,.28), 0 4px 18px rgba(212,175,55,.10), inset 0 1px 0 rgba(244,213,124,.18)",
          }
        : undefined
    }
  >
    {({ isActive }) => (
      <>
        {/* Active left glow bar */}
        {isActive && !isSubmenu && (
          <span
            aria-hidden
            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full"
            style={{
              background: "linear-gradient(180deg,#F4D57A 0%,#D4AF37 55%,#00BFFF 100%)",
              boxShadow: "0 0 10px rgba(244,213,124,.6), 0 0 4px rgba(0,191,255,.4)",
            }}
          />
        )}

        {/* Submenu connector dot */}
        {isSubmenu && (
          <span
            aria-hidden
            className="absolute left-[14px] top-1/2 -translate-y-1/2 w-1 h-1 rounded-full transition-all"
            style={{
              background: isActive ? "#F4D57A" : "rgba(148,163,184,.4)",
              boxShadow: isActive ? "0 0 8px rgba(244,213,124,.7)" : "none",
            }}
          />
        )}

        {/* Icon */}
        <i
          className={`${icon} ${isSubmenu ? "w-3.5 text-[11px]" : "w-4 text-[14px]"} text-center flex-shrink-0 transition-all`}
          style={{
            color: isActive ? "#F4D57A" : undefined,
            filter: isActive ? "drop-shadow(0 0 6px rgba(244,213,124,.45))" : undefined,
          }}
        />

        <span className="flex-1 min-w-0 break-words leading-tight">{text}</span>

        {/* Active right dot */}
        {isActive && !isSubmenu && (
          <span
            aria-hidden
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{
              background: "#F4D57A",
              boxShadow: "0 0 8px rgba(244,213,124,.8)",
            }}
          />
        )}
      </>
    )}
  </RouterNavLink>
);

/* ── Dropdown group ── */
const SidebarDropdown = ({ icon, text, children, id, openDropdown, setOpenDropdown }) => {
  const isOpen = openDropdown === id;
  return (
    <div>
      <button
        onClick={() => setOpenDropdown(isOpen ? null : id)}
        className={`group/drop flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-left transition-all duration-200 cursor-pointer
          ${isOpen
            ? "text-slate-100 bg-white/[0.025]"
            : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.03]"
          }`}
      >
        <span className="flex items-center gap-3 flex-1 min-w-0">
          <i
            className={`${icon} w-4 text-[14px] text-center flex-shrink-0 transition-colors`}
            style={{ color: isOpen ? "#C4A46A" : undefined }}
          />
          <span className="flex-1 min-w-0 break-words leading-tight">{text}</span>
        </span>
        <span
          className="flex-shrink-0 ml-2 transition-transform duration-200"
          style={{
            color: isOpen ? "#C4A46A" : "rgba(148,163,184,.5)",
            transform: isOpen ? "rotate(0deg)" : "rotate(0deg)",
          }}
        >
          {isOpen ? <MdKeyboardArrowDown size={15} /> : <MdKeyboardArrowRight size={15} />}
        </span>
      </button>

      {/* Submenu container with tree connector */}
      <div
        className={`relative overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? "max-h-[600px] opacity-100 mt-1" : "max-h-0 opacity-0"
        }`}
      >
        <div className="relative ml-[20px] pl-3 pr-2 space-y-0.5 py-1">
          {/* tree spine */}
          <span
            aria-hidden
            className="absolute left-0 top-2 bottom-2 w-px"
            style={{
              background:
                "linear-gradient(180deg, rgba(212,175,55,.35) 0%, rgba(212,175,55,.15) 50%, rgba(0,191,255,.18) 100%)",
            }}
          />
          {children}
        </div>
      </div>
    </div>
  );
};

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);
  const role = useSelector((state) => state?.isLoggedUser?.role);
  const user = useSelector((state) => state?.isLoggedUser?.data);
  const isAdmin = role && ["ADMIN", "SUPER-ADMIN", "MANAGER", "STAFF"].includes(role);
  const { logout } = useLogout();

  const close = () => { onClose(); setOpenDropdown(null); };

  return (
    <>
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 w-[270px] flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:relative lg:translate-x-0
        `}
        style={{
          background:
            "linear-gradient(180deg, #0a1424 0%, #060c1c 50%, #030712 100%)",
          borderRight: "1px solid rgba(148,163,184,.08)",
          boxShadow:
            "6px 0 32px rgba(0,0,0,.55), inset -1px 0 0 rgba(212,175,55,.06)",
        }}
      >
        {/* Top hairline accent */}
        <span
          aria-hidden
          className="block flex-shrink-0"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(212,175,55,.7) 30%, rgba(0,191,255,.65) 70%, transparent 100%)",
          }}
        />

        {/* Soft ambient orb (top) */}
        <span
          aria-hidden
          className="absolute pointer-events-none"
          style={{
            top: -40, left: -40, width: 200, height: 200, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,55,.08), transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Brand row */}
        <div
          className="relative flex items-center justify-between px-4 py-4 border-b"
          style={{ borderColor: "rgba(148,163,184,.08)" }}
        >
          <div
            className="sb-brand-link cursor-pointer flex items-center gap-2.5"
            onClick={() => {
              navigate(isAdmin ? AuthenticatedAdminRouters.ADMIN_DASHBOARD : AuthenticatedUserRouters.DASHBOARD);
              onClose();
            }}
          >
            <span className="sb-brand-visual">
              <span aria-hidden className="sb-brand-orbit" />
              <img src="/metasynexalogo1st.png" alt="MetaSynexa Bull Icon" className="sb-brand-icon" />
            </span>
            <img src="/metasynexalogo2nd.png" alt="MetaSynexa Capital" className="sb-brand-wordmark" />
            <style>{`
              @property --sb-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
              @keyframes sb-orbit-spin { to { --sb-a: 360deg; } }
              .sb-brand-visual {
                position: relative;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex: 0 0 auto;
                width: 68px;
                height: 68px;
              }
              .sb-brand-orbit {
                position: absolute;
                inset: 1px;
                pointer-events: none;
                z-index: 0;
                border-radius: 50%;
                opacity: .78;
                background: conic-gradient(
                  from var(--sb-a),
                  rgba(244,197,66,0) 0deg,
                  rgba(244,197,66,.78) 62deg,
                  rgba(0,191,255,.72) 176deg,
                  rgba(244,197,66,.18) 248deg,
                  rgba(244,197,66,0) 320deg
                );
                -webkit-mask: radial-gradient(circle, transparent 62%, #000 68%);
                mask: radial-gradient(circle, transparent 62%, #000 68%);
                filter: drop-shadow(0 0 8px rgba(244,197,66,.24)) drop-shadow(0 0 14px rgba(0,191,255,.14));
                animation: sb-orbit-spin 5.4s linear infinite;
              }
              .sb-brand-icon {
                position: relative;
                z-index: 2;
                width: 100%;
                height: 100%;
                max-width: 100%;
                max-height: 100%;
                object-fit: contain;
                display: block;
                filter: drop-shadow(0 2px 10px rgba(212,175,55,.28));
                transition: transform .35s ease, filter .35s ease;
              }
              .sb-brand-wordmark {
                height: 88px;
                width: auto;
                max-width: 200px;
                object-fit: contain;
                display: block;
                filter: drop-shadow(0 2px 8px rgba(212,175,55,.16));
                transition: transform .35s ease, filter .35s ease;
              }
              .sb-brand-link:hover .sb-brand-icon,
              .sb-brand-link:hover .sb-brand-wordmark {
                transform: scale(1.03);
                filter: drop-shadow(0 4px 16px rgba(244,197,66,.45));
              }
              .sb-brand-link:hover .sb-brand-orbit {
                opacity: .86;
                animation-duration: 5.2s;
              }
            `}</style>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg transition-all hover:bg-white/[0.05]"
            style={{ color: "rgba(212,175,55,.7)", border: "1px solid rgba(148,163,184,.12)" }}
          >
            <X size={14} />
          </button>
        </div>

        {/* User glass card */}
        <div className="px-3 pt-3 pb-2">
          <div
            className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(212,175,55,.06) 0%, rgba(255,255,255,.02) 50%, rgba(0,191,255,.03) 100%)",
              boxShadow:
                "inset 0 0 0 1px rgba(212,175,55,.14), inset 0 1px 0 rgba(255,255,255,.04)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            {/* Avatar */}
            <div
              className="relative w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #FFE9A8 0%, #D4AF37 45%, #8B6914 100%)",
                color: "#1a1208",
                boxShadow:
                  "0 4px 12px rgba(212,175,55,.35), inset 0 1px 0 rgba(255,255,255,.4), inset 0 -2px 4px rgba(0,0,0,.3)",
              }}
            >
              {user?.username?.[0]?.toUpperCase() || "U"}
              {/* online dot */}
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                style={{
                  background: "#22c55e",
                  borderColor: "#060c1c",
                  boxShadow: "0 0 6px rgba(34,197,94,.6)",
                }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-semibold capitalize truncate text-slate-100 leading-tight">
                {user?.username || "User"}
              </p>
              <p
                className="truncate leading-tight mt-0.5"
                style={{ fontSize: ".66rem", color: "rgba(0,191,255,.65)", fontFamily: "ui-monospace, monospace", letterSpacing: ".05em" }}
              >
                ID · {user?.id || "—"}
              </p>
            </div>

            <span
              className="flex-shrink-0 px-2 py-0.5 rounded-full font-semibold"
              style={{
                fontSize: ".55rem",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                background: "rgba(212,175,55,.10)",
                border: "1px solid rgba(212,175,55,.28)",
                color: "#D4AF37",
              }}
            >
              {isAdmin ? "Admin" : "Pro"}
            </span>
          </div>
        </div>

        {/* Section label */}
        <div className="px-5 pt-2 pb-1">
          <p
            className="text-[9px] font-bold uppercase"
            style={{ color: "rgba(148,163,184,.4)", letterSpacing: ".22em", fontFamily: "ui-monospace, monospace" }}
          >
            {isAdmin ? "Control Center" : "Navigation"}
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 pt-2 pb-3 space-y-0.5 hide-scrollbar">
          {!isAdmin && (
            <>
              <NavLink to={AuthenticatedUserRouters.DASHBOARD} icon="fa-solid fa-table-columns" text="Dashboard" onClose={close} />
              <SidebarDropdown id="team" icon="fa-solid fa-users" text="Capital Member" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedUserRouters.MY_REFERRALS} icon="fa-solid fa-people-group" text="Direct Referrals" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.MY_TEAM} icon="fa-solid fa-users" text="My Downline" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.MY_ALL_TEAM} icon="fa-solid fa-users-line" text="All Team" isSubmenu onClose={close} />
              </SidebarDropdown>
              {/* <NavLink to={AuthenticatedUserRouters.AI_TRADE} icon="fa-solid fa-robot" text="AI Trade" onClose={close} /> */}
              <SidebarDropdown id="ai-bot" icon="fa-solid fa-microchip" text="Capital Member Plans" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedUserRouters.BUY_AI_AGENT} icon="fa-solid fa-cart-plus" text="Portfolio Activation" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.MY_AI_AGENTS} icon="fa-solid fa-list" text="My Portfolio" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.AI_AGENT_PURCHASE_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Portfolio Activation History" isSubmenu onClose={close} />
              </SidebarDropdown>
              <SidebarDropdown id="invest" icon="fa-solid fa-sack-dollar" text=" Capital Investments" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedUserRouters.INVEST} icon="fa-solid fa-piggy-bank" text="Invest Now" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.INVESTMENT_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Investment History" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.INVESTMENT_REPORT} icon="fa-solid fa-chart-bar" text="Investment Report" isSubmenu onClose={close} />
              </SidebarDropdown>
              <SidebarDropdown id="income" icon="fa-solid fa-hand-holding-dollar" text="Partner Revenue Model" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                {/* <NavLink to={AuthenticatedUserRouters.INCOME_HISTORY} icon="fa-solid fa-dollar-sign" text="All Income" isSubmenu onClose={close} /> */}
                <NavLink to={AuthenticatedUserRouters.TRADING_INCOME_HISTORY} icon="fa-solid fa-chart-line" text="Target Performance Range" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.REFERRAL_INCOME_HISTORY} icon="fa-solid fa-share-nodes" text="Partner Acquisition Incentive" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.LEVEL_INCOME_HISTORY} icon="fa-solid fa-layer-group" text="Portfolio Performance Revenue Share" isSubmenu onClose={close} />
                {/* <NavLink to={AuthenticatedUserRouters.TEAM_BONUS_HISTORY} icon="fa-solid fa-users-gear" text="Team Bonus" isSubmenu onClose={close} /> */}
                <NavLink to={AuthenticatedUserRouters.RANK_REWARD_HISTORY} icon="fa-solid fa-trophy" text="Growth Milestone Incentive" isSubmenu onClose={close} />

                {/* <NavLink to={AuthenticatedUserRouters.ROYALTY_INCOME_HISTORY} icon="fa-solid fa-crown" text="Royalty Income" isSubmenu onClose={close} /> */}

                {/* <NavLink to={AuthenticatedUserRouters.SALARY_INCOME_HISTORY} icon="fa-solid fa-briefcase" text="Salary Income" isSubmenu onClose={close} /> */}

                {/* <NavLink to={AuthenticatedUserRouters.OVERRIDE_INCOME_HISTORY} icon="fa-solid fa-arrow-up-right-dots" text="Override Income" isSubmenu onClose={close} /> */}

{/* 
                <NavLink to={AuthenticatedUserRouters.BDF_HISTORY} icon="fa-solid fa-building" text="BDF History" isSubmenu onClose={close} /> */}

                  <NavLink to={AuthenticatedUserRouters.LEADERSHIP} icon="fa-solid fa-medal" text="Leadership Program" onClose={close} />

              </SidebarDropdown>


{/* 
              <SidebarDropdown id="wallet" icon="fa-solid fa-wallet" text="Wallets" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedUserRouters.TRADING_PROFIT_WALLET} icon="fa-solid fa-chart-line" text="Trading Profit" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.SALARY_WALLET} icon="fa-solid fa-briefcase" text="Salary Wallet" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.REQUEST_DEPOSIT} icon="fa-solid fa-circle-plus" text="Deposit" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.DEPOSIT_WALLET_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Deposit History" isSubmenu onClose={close} />
              </SidebarDropdown> */}


              <SidebarDropdown id="withdraw" icon="fa-solid fa-money-bill-transfer" text="Withdrawals" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedUserRouters.WITHDRAW} icon="fa-solid fa-arrow-right-from-bracket" text="Withdraw" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.WITHDRAWAL_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Withdrawal History" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.USER_FUND_TRANSFER} icon="fa-solid fa-right-left" text="Fund Transfer" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.USER_FUND_TRANSFER_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Transfer History" isSubmenu onClose={close} />
              </SidebarDropdown>
              <SidebarDropdown id="support" icon="fa-solid fa-headset" text="Support" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedUserRouters.RAISE_TICKET} icon="fa-solid fa-circle-plus" text="Raise Ticket" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedUserRouters.RAISE_TICKET_HISTORY} icon="fa-solid fa-circle-info" text="Ticket History" isSubmenu onClose={close} />
              </SidebarDropdown>
            
              <NavLink to={AuthenticatedUserRouters.PROFILE} icon="fa-solid fa-user" text="Profile" onClose={close} />
            </>
          )}

          {isAdmin && (
            <>
              <NavLink to={AuthenticatedAdminRouters.ADMIN_DASHBOARD} icon="fa-solid fa-table-columns" text="Dashboard" onClose={close} />
              <SidebarDropdown id="users" icon="fa-solid fa-users" text="User Management" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedAdminRouters.ALL_USERS} icon="fa-solid fa-users" text="All Users" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.ACTIVE_USERS} icon="fa-solid fa-user-check" text="Active Users" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.INACTIVE_USERS} icon="fa-solid fa-user-xmark" text="Inactive Users" isSubmenu onClose={close} />
              </SidebarDropdown>
              <NavLink to={AuthenticatedAdminRouters.TOTAL_TRANSACTIONS} icon="fa-solid fa-money-bill-transfer" text="Transactions" onClose={close} />


              {/* <NavLink to={AuthenticatedAdminRouters.TRADING_LIST} icon="fa-solid fa-chart-line" text="Trading List" onClose={close} /> */}


              <SidebarDropdown id="withdraw" icon="fa-solid fa-money-bill-transfer" text="Withdrawals" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedAdminRouters.WITHDRAWAL_REQUEST} icon="fa-solid fa-clock" text="Pending" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.APPROVED_WITHDRAWAL_REQUEST} icon="fa-solid fa-check-circle" text="Approved" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.REJECTED_WITHDRAWAL_REQUEST} icon="fa-solid fa-times-circle" text="Rejected" isSubmenu onClose={close} />
              </SidebarDropdown>



              {/* <SidebarDropdown id="fund" icon="fa-solid fa-sack-dollar" text="Fund Management" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedAdminRouters.ADD_FUND} icon="fa-solid fa-circle-plus" text="Add Fund" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.USER_ADD_FUND_REQUEST} icon="fa-solid fa-inbox" text="Fund Requests" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.USER_FUND_ACCEPTED} icon="fa-solid fa-check" text="Accepted" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.USER_FUND_REJECTED} icon="fa-solid fa-xmark" text="Rejected" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.ADD_FUND_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Fund History" isSubmenu onClose={close} />
              </SidebarDropdown> */}




              <SidebarDropdown id="income" icon="fa-solid fa-hand-holding-dollar" text="Income Reports" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedAdminRouters.INCOME_HISTORY} icon="fa-solid fa-dollar-sign" text="Partner Revenue Model" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.REFERRAL_INCOME_HISTORY} icon="fa-solid fa-share-nodes" text="Partner Acquisition Incentive" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.LEVEL_INCOME_HISTORY} icon="fa-solid fa-layer-group" text="Portfolio Performance Revenue Share" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.TRADING_PROFIT_HISTORY} icon="fa-solid fa-chart-line" text="Target Performance Range" isSubmenu onClose={close} />


              {/* 

                <NavLink to={AuthenticatedAdminRouters.TEAM_BONUS_HISTORY} icon="fa-solid fa-users-gear" text="Team Bonus" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.OVERRIDE_INCOME_HISTORY} icon="fa-solid fa-arrow-up-right-dots" text="Override Income" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.SALARY_INCOME_HISTORY} icon="fa-solid fa-briefcase" text="Salary Income" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.BDF_HISTORY} icon="fa-solid fa-building" text="BDF History" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.ROYALTY_INCOME_HISTORY} icon="fa-solid fa-crown" text="Royalty Income" isSubmenu onClose={close} /> */}


              </SidebarDropdown>

              
              <SidebarDropdown id="rank" icon="fa-solid fa-trophy" text="Growth Milestone Incentive" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedAdminRouters.MANAGE_RANK_AND_REWARD} icon="fa-solid fa-gear" text="Manage Ranks" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.RANK_REWARD_HISTORY} icon="fa-solid fa-clock-rotate-left" text="Milestone History" isSubmenu onClose={close} />
              </SidebarDropdown>


<NavLink to={AuthenticatedAdminRouters.LEADERSHIP} icon="fa-solid fa-medal" text="Leadership Management" onClose={close} />

              <NavLink to={AuthenticatedAdminRouters.MANAGE_PACKAGES} icon="fa-solid fa-boxes-stacked" text="Manage Packages" onClose={close} />

              
              <SidebarDropdown id="tickets" icon="fa-solid fa-headset" text="Support Tickets" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}>
                <NavLink to={AuthenticatedAdminRouters.PENDING_TICKETS} icon="fa-solid fa-clock" text="Pending Tickets" isSubmenu onClose={close} />
                <NavLink to={AuthenticatedAdminRouters.CLOSED_TICKETS} icon="fa-solid fa-check-circle" text="Closed Tickets" isSubmenu onClose={close} />
              </SidebarDropdown>
              
              <NavLink to={AuthenticatedAdminRouters.CHANGE_PASSWORD} icon="fa-solid fa-lock" text="Change Password" onClose={close} />
            </>
          )}
        </nav>

        {/* Hairline divider */}
        <span
          aria-hidden
          className="block flex-shrink-0"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(212,175,55,.22) 50%, transparent)",
          }}
        />

        {/* Logout */}
        <div className="p-3">
          <button
            onClick={() => logout()}
            className="group/lo flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl transition-all duration-200 cursor-pointer text-[13px] font-medium"
            style={{
              color: "rgba(248,113,113,.85)",
              background: "rgba(239,68,68,.04)",
              boxShadow: "inset 0 0 0 1px rgba(239,68,68,.15)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "rgba(239,68,68,.10)";
              e.currentTarget.style.color = "#fca5a5";
              e.currentTarget.style.boxShadow = "inset 0 0 0 1px rgba(239,68,68,.35), 0 0 14px rgba(239,68,68,.18)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "rgba(239,68,68,.04)";
              e.currentTarget.style.color = "rgba(248,113,113,.85)";
              e.currentTarget.style.boxShadow = "inset 0 0 0 1px rgba(239,68,68,.15)";
            }}
          >
            <LogOut size={15} className="flex-shrink-0" />
            <span className="flex-1 tracking-wide text-left">Logout</span>
            <span
              className="text-[10px] font-bold opacity-50 group-hover/lo:opacity-100 transition-opacity"
              style={{ letterSpacing: ".1em", fontFamily: "ui-monospace, monospace" }}
            >
              ⏻
            </span>
          </button>
        </div>
      </aside>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { width: 3px; }
        .hide-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .hide-scrollbar::-webkit-scrollbar-thumb { background: rgba(212,175,55,.18); border-radius: 2px; }
        .hide-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(212,175,55,.35); }
      `}</style>
    </>
  );
};

export default Sidebar;
