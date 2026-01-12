import { MARKETS } from '../data/Markets'

const MarketSelector = ({ currentMarket, onSelect }: any) => (
  <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
    {MARKETS.map((m) => (
      <button
        key={m.symbol}
        onClick={() => onSelect(m)}
        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
          currentMarket.symbol === m.symbol
            ? 'bg-[#F0B90B] text-black'
            : 'bg-[#1e2329] text-gray-400 hover:bg-[#2b3139]'
        }`}
      >
        {m.label}
      </button>
    ))}
  </div>
)

export default MarketSelector
