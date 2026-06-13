/* eslint-disable react/prop-types */
const CoinListItem = ({ coin, onSelect, isSelected = false }) => {
  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <button
      onClick={() => onSelect(coin)}
      className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200"
      style={{
        background: isSelected ? "rgba(212,175,55,.1)" : "transparent",
        border: isSelected ? "1px solid rgba(212,175,55,.3)" : "1px solid transparent",
      }}
      onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = "rgba(212,175,55,.05)"; }}
      onMouseLeave={e => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
    >
      <div className="flex items-center gap-2.5">
        <img src={coin.image} alt={coin.name} className="w-7 h-7 rounded-full flex-shrink-0"
          style={{ border: "1px solid rgba(212,175,55,.2)" }} />
        <div className="text-left">
          <p className="font-bold text-sm leading-tight" style={{ color: isSelected ? "#F4C542" : "#F0EAD8" }}>
            {coin.symbol?.toUpperCase()}
          </p>
          <p className="text-xs leading-tight truncate max-w-[80px]" style={{ color: "rgba(240,234,216,.45)" }}>
            {coin.name}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold" style={{ color: "#F0EAD8" }}>
          ${coin.current_price?.toLocaleString()}
        </p>
        <p className="text-xs font-bold" style={{ color: isPositive ? "#22c55e" : "#ef4444" }}>
          {isPositive ? "▲" : "▼"} {Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
        </p>
      </div>
    </button>
  );
};

export default CoinListItem;
