import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Pagination from "../../components/Screen/UserPanel/Pagination";
import PartnerCard from "../../components/Screen/UserPanel/PartnerCard";
import { setLoading } from "../../redux/slices/loadingSlice";
import { getReferralPartners } from "../../api/user.api";
import { useLocation } from "react-router-dom";
import { Search, Users } from "lucide-react";
import { RiUserAddFill } from "react-icons/ri";

const Referrals = () => {
  const location = useLocation();
  const navData = location?.state;
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const itemsPerPage = 9;

  const fetchNetworkData = async () => {
    try {
      dispatch(setLoading(true));
      const res = await getReferralPartners();
      setData(res?.data?.partners || []);
    } catch (err) { console.log(err); }
    finally { dispatch(setLoading(false)); }
  };

  useEffect(() => { fetchNetworkData(); }, []);

  const filtered = data
    .filter((u) => {
      if (navData === "active") return u.active?.isActive === true;
      if (navData === "inactive") return u.active?.isActive === false;
      return true;
    })
    .filter((p) =>
      !search ||
      p?.username?.toLowerCase().includes(search.toLowerCase()) ||
      p?.id?.toLowerCase().includes(search.toLowerCase())
    );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const visible = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const activeCount = data.filter((p) => p?.active?.isActive).length;
  const inactiveCount = data.length - activeCount;

  const filterLabel = navData === "active" ? "Active" : navData === "inactive" ? "Inactive" : "All";

  return (
    <div className="space-y-5 py-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <RiUserAddFill size={24} style={{ color: "#D4AF37" }} />
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "#F0EAD8" }}>
            Direct Referrals
            {navData && <span className="ml-2 text-base font-medium" style={{ color: "rgba(212,175,55,.6)" }}>— {filterLabel}</span>}
          </h1>
          <p className="text-sm" style={{ color: "rgba(240,234,216,.5)" }}>People you directly referred to MetaSynexa</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Referrals", value: data.length, color: "#D4AF37", bg: "rgba(212,175,55,.08)", border: "rgba(212,175,55,.2)" },
          { label: "Active", value: activeCount, color: "#22c55e", bg: "rgba(34,197,94,.08)", border: "rgba(34,197,94,.2)" },
          { label: "Inactive", value: inactiveCount, color: "#ef4444", bg: "rgba(239,68,68,.08)", border: "rgba(239,68,68,.2)" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4 text-center"
            style={{ background: s.bg, border: `1px solid ${s.border}` }}>
            <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(240,234,216,.5)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(212,175,55,.5)" }} />
        <input type="text" placeholder="Search by username or ID..."
          value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm outline-none"
          style={{ background: "rgba(212,175,55,.05)", border: "1px solid rgba(212,175,55,.2)", color: "#F0EAD8" }}
          onFocus={e => e.target.style.borderColor = "rgba(212,175,55,.5)"}
          onBlur={e => e.target.style.borderColor = "rgba(212,175,55,.2)"}
        />
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map((partner, i) => (
            <PartnerCard key={partner._id || i} partner={partner} index={(currentPage - 1) * itemsPerPage + i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 rounded-xl"
          style={{ background: "linear-gradient(145deg,#061325,#020B1E)", border: "1px solid rgba(212,175,55,.15)" }}>
          <Users size={40} className="mx-auto mb-3" style={{ color: "rgba(212,175,55,.25)" }} />
          <p className="font-semibold" style={{ color: "rgba(212,175,55,.5)" }}>No referrals found</p>
          <p className="text-sm mt-1" style={{ color: "rgba(240,234,216,.3)" }}>
            {search ? "Try a different search term" : "Share your referral link to invite people"}
          </p>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      )}
    </div>
  );
};

export default Referrals;
