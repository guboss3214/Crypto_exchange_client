interface AVGPriceModalProps {
  isOpen: boolean
}

const AVGPriceModal = ({ isOpen }: AVGPriceModalProps) => {
  if (!isOpen) return null

  return (
    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 p-3 bg-[#2b3139] border border-gray-700 rounded-lg shadow-2xl z-[100] animate-in fade-in slide-in-from-bottom-1">
      <div className="text-xs text-gray-200 leading-relaxed">
        <p className="font-bold mb-1 text-[#F0B90B]">Average Execution Price</p>
        This is the average price at which your exchange will be executed,
        taking into account all levels of liquidity <strong>
          (glasses)
        </strong>{' '}
        for the selected amount. The larger the amount, the more it may deviate
        from the market price.
      </div>
      <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-[#2b3139]"></div>
    </div>
  )
}

export default AVGPriceModal
