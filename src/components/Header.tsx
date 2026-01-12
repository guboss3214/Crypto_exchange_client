interface HeaderProps {
  price: string | number
  slug: string
}

const Header = ({ price, slug }: HeaderProps) => (
  <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
    <div className="flex items-center gap-3">
      <h1 className="text-2xl font-bold text-[#F0B90B] tracking-tight">
        Crypto exchange <span className="text-white">Simulator</span>
      </h1>
    </div>

    <div className="flex items-center gap-4">
      <div className="flex flex-col items-end">
        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">
          {slug} / USDT Live
        </span>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xl font-mono font-bold text-green-500 transition-all">
            {price} <span className="text-xs text-gray-400">USDT</span>
          </span>
        </div>
      </div>
    </div>
  </div>
)

export default Header
