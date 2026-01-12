import { Trash2, Clock, CheckCircle2 } from 'lucide-react'
import type { LimitOrder } from '../interfaces/LimitOrder'

const LimitOrdersTable = ({
  orders,
  onCancel,
}: {
  orders: LimitOrder[]
  onCancel: (id: number) => void
}) => {
  return (
    <div className="bg-[#1e2329] rounded-xl border border-gray-800 overflow-hidden shadow-xl">
      <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
        <h3 className="font-semibold text-gray-200">Open & Past Orders</h3>
        <span className="text-[10px] bg-gray-700 px-2 py-1 rounded text-gray-400 uppercase">
          LocalStorage Sync
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#161a1e] text-gray-500 uppercase text-[10px] tracking-wider">
            <tr>
              <th className="px-6 py-3">Side</th>
              <th className="px-6 py-3">Currency</th>
              <th className="px-6 py-3">Target Price</th>
              <th className="px-6 py-3">Amount (USDT)</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-gray-500 italic"
                >
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span
                      className={
                        order.side === 'BUY'
                          ? 'text-green-500 font-bold'
                          : 'text-red-500 font-bold'
                      }
                    >
                      {order.side}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-200 font-bold">
                      {order.currency ? order.currency : 'Unknown currency'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-white">
                    {order.targetPrice} USDT
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {order.amount}{' '}
                    <span className="font-mono text-white">USDT</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-white">
                      {order.status === 'pending' ? (
                        <>
                          <Clock size={14} className="text-yellow-500" />{' '}
                          Pending
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={14} className="text-green-500" />{' '}
                          Executed
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onCancel(order.id)}
                      className="text-gray-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default LimitOrdersTable
