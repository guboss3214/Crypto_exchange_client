import { AlertCircle, CheckCircle2, Loader2, X } from 'lucide-react'

interface SwapModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  isPending: boolean
  isSuccess: boolean
  amount: string
  result: string | number
  modalButtonText: string
  modalText: string
  side: string
  bestAsk: string
  tradeType: string
  targetPrice: string
}

const SwapModal = ({
  isOpen,
  onClose,
  onConfirm,
  isPending,
  isSuccess,
  amount,
  result,
  modalButtonText,
  modalText,
  side,
  bestAsk,
  tradeType,
  targetPrice,
}: SwapModalProps) => {
  if (!isOpen) return null
  const isPriceInvalid =
    tradeType === 'limit' &&
    ((side === 'BUY' && parseFloat(targetPrice) >= parseFloat(bestAsk)) ||
      (side === 'SELL' && parseFloat(targetPrice) <= parseFloat(bestAsk)))
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 max-w-xl w-full bg-[#161a1e] rounded-xl flex flex-col p-6 border border-[#F0B90B]/30 animate-in fade-in zoom-in duration-200 shadow-2xl">
      {!isSuccess ? (
        <>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">
              {tradeType === 'limit' ? 'Confirm Limit Order' : 'Confirm Swap'}
            </h3>
            {!isPending && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <div className="flex-1 space-y-4 text-sm">
            {isPriceInvalid && (
              <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-lg flex items-start gap-3 animate-pulse">
                <AlertCircle className="text-red-500 shrink-0" size={18} />
                <p className="text-red-200 text-xs">
                  {side === 'BUY'
                    ? `Limit price must be BELOW current market price (${bestAsk}). Otherwise, it should be a Market Order.`
                    : `Limit price must be ABOVE current market price (${bestAsk}).`}
                </p>
              </div>
            )}

            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400 font-medium">Type</span>
              <span className="text-white capitalize">
                {tradeType} {side}
              </span>
            </div>

            {tradeType === 'limit' && (
              <div className="flex justify-between py-2 border-b border-gray-800">
                <span className="text-gray-400 font-medium">Target Price</span>
                <span className="text-[#F0B90B] font-bold font-mono">
                  {targetPrice} USDT
                </span>
              </div>
            )}

            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">You Send</span>
              <span className="font-bold text-white">{amount} USDT</span>
            </div>

            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-400">You Receive</span>
              <span className="text-[#F0B90B] font-bold">{result} WBT</span>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button
              onClick={onClose}
              disabled={isPending}
              className="flex-1 py-3 rounded-lg bg-gray-700 hover:bg-gray-600 transition font-medium disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={isPending || isPriceInvalid}
              className={`flex-1 py-3 rounded-lg font-bold transition flex justify-center items-center gap-2 
                ${
                  isPriceInvalid
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    : 'bg-[#F0B90B] text-black hover:bg-[#d9a508]'
                } 
                disabled:opacity-50`}
            >
              {isPending ? (
                <Loader2 className="animate-spin" size={20} />
              ) : isPriceInvalid ? (
                'Invalid Price'
              ) : (
                modalButtonText
              )}
            </button>
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 animate-in zoom-in duration-300">
          <div className="bg-green-500/10 p-4 rounded-full">
            <CheckCircle2 size={56} className="text-green-500" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Success!</h3>
            <p className="text-gray-400 text-sm mt-2 px-4">
              Your {modalText}{' '}
              <span className="text-white font-medium">{amount} USDT</span> has
              been processed.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SwapModal
