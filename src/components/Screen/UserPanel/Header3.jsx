/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { maskWalletAddress } from "../../../utils/additionalFunc";
import { AuthenticatedAdminRouters, AuthenticatedUserRouters, LandingRouters } from "../../../constants/routes";
import { loginUser, logoutUser } from "../../../redux/slices/authSlice";
import { getUserDashboardAccess } from "../../../api/admin.api";
import { setLoading } from "../../../redux/slices/loadingSlice";
import { LogOut, Menu, User, ChevronDown, Search } from "lucide-react";
import BrandLogo from "../../UI/BrandLogo";

const Header3 = ({ onMenuClick }) => {
  const access = localStorage.getItem("access");
  const adminId = localStorage.getItem("adminId");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo = useSelector((state) => state?.isLoggedUser?.data);
  const role = useSelector((state) => state?.isLoggedUser?.role);
  const isAdmin = role && ["ADMIN", "SUPER-ADMIN", "MANAGER", "STAFF"].includes(role);

  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const profileBtnRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        profileMenuRef.current && !profileMenuRef.current.contains(e.target) &&
        profileBtnRef.current && !profileBtnRef.current.contains(e.target)
      ) setProfileMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (id) => {
    dispatch(setLoading(true));
    try {
      const response = await getUserDashboardAccess({ id });
      if (response?.success) {
        await dispatch(loginUser({ token: response?.token, userId: response?.data?._id, role: response?.data?.role, data: response?.data }));
        localStorage.removeItem("access");
        navigate(AuthenticatedAdminRouters.ADMIN_DASHBOARD);
        Swal.fire({ icon: "success", text: response?.message || "Access granted", toast: true, position: "top-end", showConfirmButton: false, timer: 3000, timerProgressBar: true });
      }
    } catch {
      Swal.fire({ icon: "error", text: "Something went wrong!", toast: true, position: "top-end", showConfirmButton: false, timer: 3000, timerProgressBar: true });
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutHandler = () => {
    Swal.fire({
      title: "Are you sure?", text: "Do you want to logout?", icon: "warning",
      showCancelButton: true, confirmButtonText: "Yes, logout", cancelButtonText: "Cancel",
      background: "#061325", color: "#f0ead8",
      confirmButtonColor: "#D4AF37", cancelButtonColor: "rgba(212,175,55,.2)",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logoutUser());
        toast.success("Logged out successfully");
        navigate(LandingRouters.USER_LOGIN);
      }
    });
  };

  const onLogout = access ? () => handleSubmit(adminId) : logoutHandler;

  return (
    <header className="flex items-center justify-between gap-4 py-3 px-4 mb-2"
      style={{ borderBottom: "1px solid rgba(212,175,55,.12)", background: "rgba(2,11,30,.6)", backdropFilter: "blur(12px)" }}>

      {/* Left: hamburger + logo + search */}
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg transition-colors"
          style={{ color: "rgba(212,175,55,.7)", border: "1px solid rgba(212,175,55,.2)", background: "rgba(212,175,55,.06)" }}>
          <Menu size={18} />
        </button>

        {/* Brand logo — visible on mobile when sidebar is hidden */}
        <Link to="/" className="lg:hidden flex items-center gap-2">
          <span className="dh-brand-visual">
            <span aria-hidden className="dh-brand-orbit" />
            <img src="/metasynexalogo1st.png" alt="MetaSynexa Bull Icon" className="dh-brand-icon" />
          </span>
          <img src="/metasynexalogo2nd.png" alt="MetaSynexa Capital" className="dh-brand-wordmark" />
          <style>{`
            @property --dh-a { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
            @keyframes dh-orbit-spin { to { --dh-a: 360deg; } }
            .dh-brand-visual {
              position: relative;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              flex: 0 0 auto;
              width: 56px;
              height: 56px;
            }
            .dh-brand-orbit {
              position: absolute;
              inset: 1px;
              pointer-events: none;
              z-index: 0;
              border-radius: 50%;
              opacity: .78;
              background: conic-gradient(
                from var(--dh-a),
                rgba(244,197,66,0) 0deg,
                rgba(244,197,66,.78) 62deg,
                rgba(0,191,255,.72) 176deg,
                rgba(244,197,66,.18) 248deg,
                rgba(244,197,66,0) 320deg
              );
              -webkit-mask: radial-gradient(circle, transparent 62%, #000 68%);
              mask: radial-gradient(circle, transparent 62%, #000 68%);
              filter: drop-shadow(0 0 8px rgba(244,197,66,.24)) drop-shadow(0 0 14px rgba(0,191,255,.14));
              animation: dh-orbit-spin 5.4s linear infinite;
            }
            .dh-brand-icon {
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
            .dh-brand-wordmark {
              height: 70px;
              width: auto;
              object-fit: contain;
              display: block;
              filter: drop-shadow(0 2px 8px rgba(212,175,55,.16));
              transition: transform .35s ease, filter .35s ease;
            }
            a:hover .dh-brand-icon,
            a:hover .dh-brand-wordmark {
              transform: scale(1.03);
              filter: drop-shadow(0 4px 16px rgba(244,197,66,.45));
            }
            a:hover .dh-brand-orbit {
              opacity: .86;
              animation-duration: 5.2s;
            }
          `}</style>
        </Link>

        <div className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ background: "rgba(6,19,37,.8)", border: "1px solid rgba(212,175,55,.14)" }}>
          <Search size={14} style={{ color: "rgba(212,175,55,.5)" }} />
          <input type="text" placeholder="Search..."
            className="bg-transparent text-xs outline-none w-48 placeholder-[rgba(240,234,216,.3)]"
            style={{ color: "#f0ead8" }} />
        </div>
      </div>

      {/* Right: status + profile */}
      <div className="flex items-center gap-3">
        {/* Panel badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(6,19,37,.8)", border: "1px solid rgba(212,175,55,.18)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-medium" style={{ color: "rgba(240,234,216,.7)" }}>
            {isAdmin ? "Admin Panel" : "User Panel"}
          </span>
        </div>

        {/* Profile dropdown */}
        <div className="relative">
          <button ref={profileBtnRef} onClick={() => setProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all"
            style={{ border: "1px solid rgba(212,175,55,.2)", background: "rgba(6,19,37,.8)" }}>
            <div className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#D4AF37,#00BFFF)", color: "#020B1E" }}>
              {userInfo?.username?.[0]?.toUpperCase() || "U"}
            </div>
            <span className="hidden sm:block text-xs font-medium capitalize max-w-[80px] truncate"
              style={{ color: "#f0ead8" }}>{userInfo?.username || "User"}</span>
            <ChevronDown size={12} style={{ color: "rgba(212,175,55,.6)", transform: isProfileMenuOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
          </button>

          {/* Dropdown */}
          <div ref={profileMenuRef}
            className={`absolute right-0 mt-2 w-56 rounded-xl shadow-2xl z-50 transition-all duration-200 ${isProfileMenuOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
            style={{ background: "linear-gradient(180deg,#061325,#020B1E)", border: "1px solid rgba(212,175,55,.22)", boxShadow: "0 20px 40px rgba(0,8,20,.6)" }}>

            {/* Top hairline */}
            <span style={{ display: "block", height: "1px", background: "linear-gradient(90deg,transparent,#D4AF37,#00BFFF,transparent)" }} />

            <div className="p-3 border-b" style={{ borderColor: "rgba(212,175,55,.1)" }}>
              <p className="text-xs font-bold capitalize" style={{ color: "#f0ead8" }}>{userInfo?.username || "User"}</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(0,191,255,.6)", fontFamily: "monospace" }}>
                {maskWalletAddress(userInfo?.account) || userInfo?.id || ""}
              </p>
            </div>

            <div className="p-1.5">
              <Link to={AuthenticatedUserRouters.PROFILE} onClick={() => setProfileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all"
                style={{ color: "rgba(240,234,216,.7)" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,175,55,.08)"; e.currentTarget.style.color = "#f0ead8"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(240,234,216,.7)"; }}>
                <User size={13} style={{ color: "rgba(212,175,55,.7)" }} />
                My Profile
              </Link>
            </div>

            <div className="p-1.5 border-t" style={{ borderColor: "rgba(212,175,55,.1)" }}>
              <button onClick={() => { setProfileMenuOpen(false); onLogout(); }}
                className="flex items-center gap-2.5 px-3 py-2 w-full rounded-lg text-xs transition-all cursor-pointer"
                style={{ color: "rgba(239,68,68,.75)" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,.08)"; e.currentTarget.style.color = "#ef4444"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(239,68,68,.75)"; }}>
                <LogOut size={13} />
                {access ? "Back to Admin" : "Logout"}
              </button>
            </div>
          </div>
        </div>

        {/* Quick logout btn */}
        <button onClick={onLogout}
          className="w-8 h-8 flex items-center justify-center rounded-lg transition-all"
          style={{ color: "rgba(239,68,68,.7)", border: "1px solid rgba(239,68,68,.18)", background: "rgba(239,68,68,.04)" }}
          title="Logout"
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,.12)"; e.currentTarget.style.color = "#ef4444"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,.04)"; e.currentTarget.style.color = "rgba(239,68,68,.7)"; }}>
          <LogOut size={14} />
        </button>
      </div>
    </header>
  );
};

export default Header3;
