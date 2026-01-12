import { AlertTriangle, X } from 'lucide-react'

interface DeleteLimitOrderModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  orderId: number | null
}

const DeleteLimitOrderModal = ({
  isOpen,
  onClose,
  onConfirm,
  orderId,
}: DeleteLimitOrderModalProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1e2329] w-full max-w-md rounded-2xl border border-gray-800 shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="flex justify-between items-center p-6 border-b border-gray-800">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <AlertTriangle className="text-red-500" size={24} />
            Cancel Order
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-gray-300 leading-relaxed text-center">
            Are you sure you want to cancel limit order{' '}
            <span className="text-white font-mono font-bold">#{orderId}</span>?
          </p>
        </div>

        <div className="flex gap-3 p-6 bg-[#161a1e]">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-semibold transition-all"
          >
            Keep Order
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold transition-all shadow-lg shadow-red-900/20"
          >
            Delete Order
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteLimitOrderModal
