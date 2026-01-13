interface OrderbookProps {
  asks: [string, string][] | undefined
  slug: string
}

const Orderbook = ({ asks, slug }: OrderbookProps) => (
  <div className="bg-[#1e2329] p-6 rounded-xl border border-gray-800 text-white">
    <h2 className="text-sm mb-3 text-gray-400 uppercase tracking-widest font-medium">
      Orderbook (Asks)
    </h2>
    <div className="space-y-1 font-mono">
      <div className="flex justify-between text-xs text-gray-500 mb-2">
        <span>Price (USDT)</span>
        <span>Amount ({slug})</span>
      </div>
      {asks?.slice(0, 5).map((ask, i) => (
        <div
          key={i}
          className="flex justify-between text-sm hover:bg-white/5 transition px-1"
        >
          <span className="text-red-500 font-medium">{ask[0]}</span>
          <span className="text-gray-300">{ask[1]}</span>
        </div>
      ))}
    </div>
  </div>
)

export default Orderbook
