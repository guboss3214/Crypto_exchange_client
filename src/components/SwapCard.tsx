import { MoveDown, Info } from 'lucide-react'
import SwapModal from './Modals/SwapModal'
import { useState } from 'react'
import AVGPriceModal from './Modals/AVGPriceModal'
import { OrderService } from '../helpers/storage'

interface SwapCardProps {
  amount: string
  setAmount: (val: string) => void
  result: string | number
  slippage: string
  avgPrice: string
  withCommission: number
  onOrderCreated?: () => void
  slug: string
  bestAsk: string
}

const SwapCard = ({
  amount,
  setAmount,
  result,
  slippage,
  avgPrice,
  withCommission,
  onOrderCreated,
  slug,
  bestAsk,
}: SwapCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAVGModalOpen, setIsAVGModalOpen] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [tradeType, setTradeType] = useState<'market' | 'limit'>('market')
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY')
  const [targetPrice, setTargetPrice] = useState('')

  const handleConfirmSwap = () => {
    setIsPending(true)

    const orderSide = tradeType === 'market' ? 'BUY' : side

    if (tradeType === 'market') {
      setTimeout(() => {
        setIsPending(false)
        setIsSuccess(true)
        setTimeout(() => {
          setIsSuccess(false)
          setIsModalOpen(false)
          setAmount('')
        }, 2500)
      }, 1500)
    } else {
      const newOrder = {
        id: Date.now(),
        targetPrice: parseFloat(targetPrice),
        amount: amount,
        result: result,
        side: orderSide,
        currency: slug,
        status: 'pending' as const,
        createdAt: new Date().toISOString(),
      }

      OrderService.saveOrder(newOrder)

      setTimeout(() => {
        setIsPending(false)
        setIsSuccess(true)
        setTimeout(() => {
          setIsSuccess(false)
          setIsModalOpen(false)
          setAmount('')
          setTargetPrice('')
          if (onOrderCreated) onOrderCreated()
        }, 1500)
      }, 1000)
    }
  }

  const buttonText = tradeType === 'market' ? 'Swap Now' : 'Set Limit Order'
  const isButtonDisabled =
    tradeType === 'limit'
      ? !amount || !targetPrice || parseFloat(amount) <= 0
      : !amount || parseFloat(amount) <= 0
  const modalButtonText =
    tradeType === 'market' ? 'Confirm Swap' : 'Set Limit Order'
  const modalText = tradeType === 'market' ? 'swap of' : 'limit order'

  return (
    <div className="bg-[#1e2329] p-6 rounded-xl shadow-lg border border-gray-800 text-white">
      <h2 className="text-xl mb-4 font-semibold">Quick Swap</h2>
      <div className="space-y-4">
        <div>
          <div className="flex gap-4 mb-4 border-b border-gray-800">
            {['market', 'limit'].map((type) => (
              <button
                key={type}
                onClick={() => setTradeType(type as any)}
                className={`pb-2 text-sm capitalize transition-all ${
                  tradeType === type
                    ? 'text-[#F0B90B] border-b-2 border-[#F0B90B]'
                    : 'text-gray-500'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          {tradeType === 'limit' && (
            <div className="mb-4">
              <label className="text-xs text-gray-400 ml-1">
                Limit Price (USDT)
              </label>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                className="w-full bg-[#2b3139] border border-gray-700 p-3.5 rounded-lg focus:outline-none focus:border-[#F0B90B]"
                placeholder="Enter the price to trigger..."
              />
            </div>
          )}
          <label className="text-sm text-gray-400">Give USDT</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-[#2b3139] border border-gray-700 p-3 rounded mt-1 focus:outline-none focus:border-[#F0B90B]"
            placeholder="0.00"
          />
        </div>
        <div className="flex justify-center -my-2 relative z-10">
          <div className="bg-[#2b3139] p-2 rounded-full border border-gray-700">
            <MoveDown size={18} className="text-[#F0B90B]" />
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-400">
            Receive {slug} (approx)
          </label>
          <input
            type="text"
            value={result}
            readOnly
            className="w-full bg-[#2b3139] border border-gray-700 p-3 rounded mt-1 text-gray-400 font-mono"
          />
        </div>
        {parseFloat(amount) > 0 && (
          <div className="bg-[#161a1e] p-4 rounded-lg border border-gray-800 space-y-2 text-sm">
            <div className="flex justify-between items-center relative">
              <span className="text-gray-400 flex items-center gap-1">
                Avg. Price
                <div className="relative flex items-center">
                  <Info
                    onMouseEnter={() => setIsAVGModalOpen(true)}
                    onMouseLeave={() => setIsAVGModalOpen(false)}
                    size={14}
                    className="cursor-help text-gray-500 hover:text-white transition-colors"
                  />
                  <AVGPriceModal isOpen={isAVGModalOpen} />
                </div>
              </span>
              <span className="font-mono">{avgPrice} USDT</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-400">Price Impact (Slippage)</span>
              <span
                className={
                  parseFloat(slippage) > 0.5 ? 'text-red-500' : 'text-green-500'
                }
              >
                {parseFloat(slippage) < 0.01 ? '< 0.01' : slippage}%
              </span>
            </div>

            <div className="pt-2 border-t border-gray-800 flex justify-between font-medium">
              <span className="text-gray-400">Total with Comm. (0.1%)</span>
              <span className="text-[#F0B90B]">
                {withCommission.toFixed(4)} USDT
              </span>
            </div>
          </div>
        )}
        {tradeType === 'market' ? (
          <button
            disabled={isButtonDisabled}
            onClick={() => {
              setSide('BUY')
              setIsModalOpen(true)
            }}
            className="w-full bg-[#F0B90B] text-black font-bold py-3 rounded-lg hover:bg-[#d9a508] transition duration-200 mt-2"
          >
            {buttonText}
          </button>
        ) : (
          <div className="flex gap-4">
            <button
              disabled={isButtonDisabled}
              onClick={() => {
                setSide('SELL')
                setIsModalOpen(true)
              }}
              className="w-full bg-red-600 text-black font-bold py-3 rounded-lg hover:bg-red-500 transition duration-200 mt-2"
            >
              Sell
            </button>
            <button
              disabled={isButtonDisabled}
              onClick={() => {
                setSide('BUY')
                setIsModalOpen(true)
              }}
              className="w-full bg-green-600 text-black font-bold py-3 rounded-lg hover:bg-green-500 transition duration-200 mt-2"
            >
              Buy
            </button>
          </div>
        )}
      </div>
      <SwapModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmSwap}
        isPending={isPending}
        isSuccess={isSuccess}
        amount={amount}
        result={result}
        modalButtonText={modalButtonText}
        modalText={modalText}
        side={side}
        bestAsk={bestAsk}
        tradeType={tradeType}
        targetPrice={targetPrice}
      />
    </div>
  )
}

export default SwapCard
