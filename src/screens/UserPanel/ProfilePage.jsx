/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { TwitterShareButton, TelegramShareButton, WhatsappShareButton } from "react-share";
import { useDispatch, useSelector } from "react-redux";
import { shareReferralCode } from "../../utils/additionalFunc";
import { setLoading } from "../../redux/slices/loadingSlice";
import { updateProfile } from "../../api/user.api";
import { toast } from "react-toastify";
import { Copy, CheckCircle, Download, Share2, User, Mail, Phone, Globe, Wallet, Hash, Shield, QrCode } from "lucide-react";
import { RiUserFill, RiShareFill, RiShieldCheckLine, RiCheckboxCircleFill, RiCloseCircleFill } from "react-icons/ri";
import { motion } from "framer-motion";

/* ── Brand tokens ── */
const G = "#D4AF37", GB = "#F4C542", C = "#00BFFF";
const card = "linear-gradient(145deg,#0a1f3a 0%,#061325 55%,#020B1E 100%)";
const hairline = `linear-gradient(90deg,transparent,${G} 40%,${C} 60%,transparent)`;

/* ── Read-only field ── */
const InfoField = ({ label, value, icon: Icon, mono = false, copyable = false }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(value || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-semibold mb-1.5 uppercase tracking-wider"
        style={{ color: "rgba(212,175,55,.65)" }}>
        {Icon && <Icon size={12} />} {label}
      </label>
      <div className="relative">
        <div className="w-full px-4 py-3 rounded-xl text-sm flex items-center justify-between gap-2"
          style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.15)", color: "rgba(240,234,216,.7)", fontFamily: mono ? "monospace" : "inherit" }}>
          <span className="truncate">{value || "Not Available"}</span>
          {copyable && (
            <button onClick={handleCopy} className="flex-shrink-0 transition-all"
              style={{ color: copied ? "#22c55e" : "rgba(212,175,55,.5)" }}>
              {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ── Tab button ── */
const TabBtn = ({ id, label, icon: Icon, active, onClick }) => (
  <button onClick={() => onClick(id)}
    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
    style={active
      ? { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E", boxShadow: "0 4px 14px rgba(212,175,55,.25)" }
      : { background: "rgba(212,175,55,.06)", border: "1px solid rgba(212,175,55,.18)", color: "rgba(240,234,216,.6)" }
    }
    onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#F0EAD8"; }}
    onMouseLeave={e => { if (!active) e.currentTarget.style.color = "rgba(240,234,216,.6)"; }}
  >
    <Icon size={15} /> {label}
  </button>
);

/* ══════════════════════════════════════════════════════════ */
const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const userInfo = useSelector((s) => s?.isLoggedUser?.data);
  const location = window.location.origin;
  const referCode = `${location}/register?referral=${userInfo?.id}`;
  const [profileData, setProfileData] = useState({});

  useEffect(() => {
    setProfileData({
      id: userInfo?.id,
      walletAddress: userInfo?.account,
      username: userInfo?.username,
      email: userInfo?.email || "Not Available",
      mobile: userInfo?.mobile || "Not Available",
      country: userInfo?.country || "Not Available",
      countryCode: userInfo?.countryCode || "Not Available",
      picture: userInfo?.picture || "https://api.dicebear.com/8.x/lorelei/svg?seed=Lanre",
      rankKey: userInfo?.rankKey,
      active: userInfo?.active,
      createdAt: userInfo?.createdAt,
    });
  }, [userInfo]);

  const tabs = [
    { id: "profile", label: "Profile", icon: RiUserFill },
    { id: "share", label: "Share & Refer", icon: RiShareFill },
  ];

  return (
    <div className="max-w-4xl mx-auto py-4 space-y-5">

      {/* ── Page header ── */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiUserFill size={24} style={{ color: G }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>My Profile</h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>Manage your account details and referral link</p>
        </div>
      </div>

      {/* ── Profile summary card ── */}
      <div className="rounded-xl overflow-hidden"
        style={{ background: card, border: `1px solid rgba(212,175,55,.22)`, boxShadow: "0 4px 28px rgba(0,8,20,.5)" }}>
        <div style={{ height: 3, background: hairline }} />
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-full overflow-hidden"
              style={{ border: "2px solid rgba(212,175,55,.4)", boxShadow: "0 0 20px rgba(212,175,55,.15)" }}>
              <img src={profileData?.picture} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2"
              style={{ background: profileData?.active?.isActive ? "#22c55e" : "#ef4444", borderColor: "#020B1E" }} />
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl font-black capitalize" style={{ color: "#F0EAD8" }}>
              {profileData?.username || "User"}
            </h2>
            <p className="text-sm mt-0.5" style={{ color: C, fontFamily: "monospace" }}>{profileData?.id || "-"}</p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
              {/* Status badge */}
              <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                style={{
                  background: profileData?.active?.isActive ? "rgba(34,197,94,.1)" : "rgba(239,68,68,.1)",
                  border: `1px solid ${profileData?.active?.isActive ? "rgba(34,197,94,.3)" : "rgba(239,68,68,.3)"}`,
                  color: profileData?.active?.isActive ? "#22c55e" : "#ef4444",
                }}>
                {profileData?.active?.isActive ? <RiCheckboxCircleFill size={11} /> : <RiCloseCircleFill size={11} />}
                {profileData?.active?.isActive ? "Active" : "Inactive"}
              </span>

              {/* Verified badge */}
              {profileData?.active?.isVerified && (
                <span className="flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(0,191,255,.1)", border: "1px solid rgba(0,191,255,.3)", color: C }}>
                  <RiShieldCheckLine size={11} /> Verified
                </span>
              )}

              {/* Rank badge */}
              {profileData?.rankKey && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", color: GB }}>
                  🏆 {profileData.rankKey.replace(/_/g, " ")}
                </span>
              )}

              {/* Joined */}
              {profileData?.createdAt && (
                <span className="text-xs px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(240,234,216,.05)", border: "1px solid rgba(240,234,216,.1)", color: "rgba(240,234,216,.45)" }}>
                  Joined {new Date(profileData.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-2">
        {tabs.map((t) => (
          <TabBtn key={t.id} id={t.id} label={t.label} icon={t.icon} active={activeTab === t.id} onClick={setActiveTab} />
        ))}
      </div>

      {/* ── Tab content ── */}
      <div className="rounded-xl overflow-hidden"
        style={{ background: card, border: `1px solid rgba(212,175,55,.22)`, boxShadow: "0 4px 28px rgba(0,8,20,.5)" }}>
        <div style={{ height: 2, background: hairline }} />
        <div className="p-5 sm:p-7">
          {activeTab === "profile" && (
            <ProfileContent profileData={profileData} setProfileData={setProfileData} />
          )}
          {activeTab === "share" && (
            <ShareContent referralLink={referCode} />
          )}
        </div>
      </div>
    </div>
  );
};

/* ══ Profile tab ══ */
const ProfileContent = ({ profileData, setProfileData }) => {
  const dispatch = useDispatch();

  const fields = [
    { label: "User ID", value: profileData?.id, icon: Hash, mono: true, copyable: true },
    { label: "Username", value: profileData?.username, icon: User },
    { label: "Email Address", value: profileData?.email, icon: Mail },
    { label: "Mobile Number", value: profileData?.mobile, icon: Phone },
    { label: "Country", value: profileData?.country, icon: Globe },
    { label: "Country Code", value: profileData?.countryCode, icon: Globe },
    { label: "Wallet Address", value: profileData?.walletAddress, icon: Wallet, mono: true, copyable: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <span style={{ width: 3, height: 18, borderRadius: 2, background: `linear-gradient(180deg,${G},${C})`, display: "block" }} />
        <h2 className="text-base font-bold" style={{ color: "#F0EAD8" }}>Personal Information</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((f) => (
          <InfoField key={f.label} {...f} />
        ))}
      </div>

      {/* Account status section */}
      <div className="pt-4" style={{ borderTop: "1px solid rgba(212,175,55,.1)" }}>
        <div className="flex items-center gap-2 mb-3">
          <span style={{ width: 3, height: 18, borderRadius: 2, background: `linear-gradient(180deg,${G},${C})`, display: "block" }} />
          <h3 className="text-sm font-bold" style={{ color: "#F0EAD8" }}>Account Status</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Account", value: profileData?.active?.isActive ? "Active" : "Inactive", color: profileData?.active?.isActive ? "#22c55e" : "#ef4444", bg: profileData?.active?.isActive ? "rgba(34,197,94,.08)" : "rgba(239,68,68,.08)", border: profileData?.active?.isActive ? "rgba(34,197,94,.2)" : "rgba(239,68,68,.2)" },
            { label: "Verified", value: profileData?.active?.isVerified ? "Yes" : "No", color: profileData?.active?.isVerified ? C : "rgba(240,234,216,.4)", bg: "rgba(0,191,255,.06)", border: "rgba(0,191,255,.15)" },
            { label: "Blocked", value: profileData?.active?.isBlocked ? "Yes" : "No", color: profileData?.active?.isBlocked ? "#ef4444" : "#22c55e", bg: "rgba(212,175,55,.05)", border: "rgba(212,175,55,.12)" },
            { label: "Rank", value: profileData?.rankKey ? profileData.rankKey.replace(/_/g, " ") : "No Rank", color: GB, bg: "rgba(212,175,55,.06)", border: "rgba(212,175,55,.15)" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl p-3 text-center"
              style={{ background: s.bg, border: `1px solid ${s.border}` }}>
              <p className="text-xs font-bold truncate" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.4)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ══ Share tab ══ */
const ShareContent = ({ referralLink }) => {
  const [copied, setCopied] = useState(false);
  const qrRef = useRef(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadQR = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (canvas) {
      const link = document.createElement("a");
      link.download = "MetaSynexa-referral-qr.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <span style={{ width: 3, height: 18, borderRadius: 2, background: `linear-gradient(180deg,${G},${C})`, display: "block" }} />
        <h2 className="text-base font-bold" style={{ color: "#F0EAD8" }}>Share & Earn</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

        {/* QR Code */}
        <div className="flex flex-col items-center gap-4">
          <div ref={qrRef} className="p-4 rounded-2xl"
            style={{ background: "#ffffff", border: "3px solid rgba(212,175,55,.4)", boxShadow: "0 0 30px rgba(212,175,55,.15)" }}>
            <QRCodeCanvas value={referralLink} size={180} fgColor="#020B1E" bgColor="#ffffff" />
          </div>
          <motion.button onClick={handleDownloadQR}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold"
            style={{ background: "rgba(212,175,55,.08)", border: "1px solid rgba(212,175,55,.25)", color: G }}
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(212,175,55,.16)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(212,175,55,.08)"}>
            <Download size={15} /> Download QR Code
          </motion.button>
        </div>

        {/* Referral link + social */}
        <div className="space-y-5">
          {/* Link */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider mb-2 block"
              style={{ color: "rgba(212,175,55,.65)" }}>Your Referral Link</label>
            <div className="flex gap-2">
              <div className="flex-1 px-3 py-3 rounded-xl text-xs truncate"
                style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.18)", color: "rgba(240,234,216,.6)", fontFamily: "monospace" }}>
                {referralLink}
              </div>
              <motion.button onClick={handleCopy}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold flex-shrink-0"
                style={copied
                  ? { background: "rgba(34,197,94,.12)", border: "1px solid rgba(34,197,94,.3)", color: "#22c55e" }
                  : { background: `linear-gradient(135deg,#b78f1c,${G})`, color: "#020B1E" }
                }
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                {copied ? <><CheckCircle size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
              </motion.button>
            </div>
          </div>

          {/* How it works */}
          <div className="p-4 rounded-xl space-y-2"
            style={{ background: "rgba(212,175,55,.04)", border: "1px solid rgba(212,175,55,.12)" }}>
            <p className="text-xs font-bold mb-2" style={{ color: G }}>How Referral Works</p>
            {[
              "Share your unique referral link",
              "Friend registers using your link",
              "You earn sponsor income on their AI Agent purchase",
              "5-level deep sponsor income unlocked",
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs" style={{ color: "rgba(240,234,216,.55)" }}>
                <span className="font-black flex-shrink-0" style={{ color: "rgba(212,175,55,.5)" }}>0{i + 1}</span>
                {s}
              </div>
            ))}
          </div>

          {/* Social share */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-3"
              style={{ color: "rgba(212,175,55,.65)" }}>Share on Social Media</p>
            <div className="flex items-center gap-3">
              {[
                {
                  btn: <TwitterShareButton url={referralLink} title="Join me on MetaSynexa — AI-powered trading platform!">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                      style={{ background: "rgba(29,161,242,.1)", border: "1px solid rgba(29,161,242,.3)", color: "#1da1f2" }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(29,161,242,.2)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(29,161,242,.1)"}>
                      <i className="fab fa-twitter text-lg" />
                    </div>
                  </TwitterShareButton>
                },
                {
                  btn: <TelegramShareButton url={referralLink} title="Join me on MetaSynexa!">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                      style={{ background: "rgba(0,136,204,.1)", border: "1px solid rgba(0,136,204,.3)", color: "#0088cc" }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(0,136,204,.2)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(0,136,204,.1)"}>
                      <i className="fab fa-telegram text-lg" />
                    </div>
                  </TelegramShareButton>
                },
                {
                  btn: <WhatsappShareButton url={referralLink} title="Join me on MetaSynexa!">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                      style={{ background: "rgba(37,211,102,.1)", border: "1px solid rgba(37,211,102,.3)", color: "#25d366" }}
                      onMouseEnter={e => e.currentTarget.style.background = "rgba(37,211,102,.2)"}
                      onMouseLeave={e => e.currentTarget.style.background = "rgba(37,211,102,.1)"}>
                      <i className="fab fa-whatsapp text-lg" />
                    </div>
                  </WhatsappShareButton>
                },
                {
                  btn: <button onClick={() => shareReferralCode(referralLink)}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
                    style={{ background: "rgba(212,175,55,.08)", border: "1px solid rgba(212,175,55,.25)", color: G }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(212,175,55,.18)"}
                    onMouseLeave={e => e.currentTarget.style.background = "rgba(212,175,55,.08)"}>
                    <Share2 size={16} />
                  </button>
                },
              ].map((s, i) => <div key={i}>{s.btn}</div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
