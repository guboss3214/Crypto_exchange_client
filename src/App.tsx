import { useState, useEffect } from 'react'
import { AdvancedRealTimeChart } from 'react-ts-tradingview-widgets'
import { api } from './api/axios'
import Header from './components/Header'
import SwapCard from './components/SwapCard'
import Orderbook from './components/Orderbook'
import { calculateExecutionPrice } from './helpers/utils'
import LimitOrdersTable from './components/LimitOrdersTable'
import type { LimitOrder } from './interfaces/LimitOrder'
import { OrderService } from './helpers/storage'
import DeleteLimitOrderModal from './components/Modals/DeleteLimitOrderModal'
import { MARKETS } from './data/Markets'
import MarketSelector from './components/MarketSelector'
import MarketsTable from './components/MarketsTable'

interface OrderbookData {
  asks: [string, string][]
  bids: [string, string][]
  updatedAt: string
}

const App = () => {
  const [orderbook, setOrderbook] = useState<OrderbookData | null>(null)
  const [amount, setAmount] = useState<string>('')
  const [orders, setOrders] = useState<LimitOrder[]>(OrderService.getOrders())
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null)
  const [currentMarket, setCurrentMarket] = useState(MARKETS[0])
  const [allMarkets, setAllMarkets] = useState({})

  const refreshOrders = () => setOrders(OrderService.getOrders())

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get(
          `/orderbook?market=${currentMarket.symbol}`
        )
        setOrderbook(data)
        if (data.asks?.[0]?.[0]) {
          const currentPrice = parseFloat(data.asks[0][0])
          const currentOrders = OrderService.getOrders() as LimitOrder[]
          let hasChanges = false

          const updatedOrders = currentOrders.map((order: LimitOrder) => {
            if (
              order.status === 'pending' &&
              order.currency === currentMarket.currency
            ) {
              if (order.side === 'BUY' && currentPrice <= order.targetPrice) {
                hasChanges = true
                return { ...order, status: 'completed' as const }
              }
              if (order.side === 'SELL' && currentPrice >= order.targetPrice) {
                hasChanges = true
                return { ...order, status: 'completed' as const }
              }
            }
            return order
          })

          if (hasChanges) {
            localStorage.setItem('limit_orders', JSON.stringify(updatedOrders))
            setOrders(updatedOrders)
          }
        }
      } catch (err) {
        console.error('Failed to load data', err)
      }
    }
    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [currentMarket])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get('/orderbook?market=ALL')
        setAllMarkets(data)
      } catch (err) {
        console.error('Failed to load data', err)
      }
    }
    fetchData()
    const interval = setInterval(fetchData, 10000)
    return () => clearInterval(interval)
  }, [])

  const handleCancelOrder = (id: number) => {
    const updated = OrderService.cancelOrder(id) as LimitOrder[]
    setOrders(updated)
  }

  const promptDelete = (id: number) => {
    setSelectedOrderId(id)
    setIsDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    if (selectedOrderId) {
      handleCancelOrder(selectedOrderId)
      setIsDeleteModalOpen(false)
      setSelectedOrderId(null)
    }
  }

  const bestAsk = orderbook?.asks?.[0]?.[0] || '0'
  const execution =
    amount && orderbook?.asks
      ? calculateExecutionPrice(parseFloat(amount), orderbook.asks)
      : { totalWbt: 0, avgPrice: 0, slippage: 0 }

  const commission = (parseFloat(amount) * 0.001).toFixed(4)
  const totalToPay = parseFloat(amount) + parseFloat(commission) || 0

  return (
    <div className="min-h-screen bg-[#0b0e11] text-white font-sans selection:bg-[#F0B90B]/30">
      <div className="max-w-[1600px] mx-auto p-4 space-y-4">
        <Header price={bestAsk} slug={currentMarket.currency} />
        <MarketSelector
          currentMarket={currentMarket}
          onSelect={setCurrentMarket}
        />

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-3 space-y-4">
            <div className="sticky top-20 space-y-4">
              <SwapCard
                amount={amount}
                setAmount={setAmount}
                result={execution.totalWbt.toFixed(4)}
                slippage={execution.slippage.toFixed(2)}
                avgPrice={execution.avgPrice.toFixed(4)}
                withCommission={totalToPay}
                onOrderCreated={refreshOrders}
                slug={currentMarket.currency}
                bestAsk={bestAsk}
              />
              <Orderbook asks={orderbook?.asks} slug={currentMarket.currency} />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-9 space-y-4">
            <div className="h-[550px] bg-[#1e2329] rounded-xl overflow-hidden border border-gray-800 shadow-2xl relative">
              <AdvancedRealTimeChart
                symbol={`WHITEBIT:${currentMarket.symbolForChart}`}
                theme="dark"
                interval="30"
                autosize
              />
            </div>

            <div className="bg-[#1e2329] rounded-xl border border-gray-800 shadow-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-800 bg-[#161a1e]/30 flex justify-between items-center">
                <h3 className="font-bold text-gray-200 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <div className="w-2 h-2 bg-[#F0B90B] rounded-full animate-pulse" />
                  Active Limit Orders
                </h3>
                <span className="text-[10px] text-gray-500 font-mono font-bold bg-black/20 px-2 py-1 rounded">
                  TOTAL: {orders.filter((o) => o.status === 'pending').length}
                </span>
              </div>
              <LimitOrdersTable orders={orders} onCancel={promptDelete} />
            </div>
          </div>
        </div>

        <div className="pt-4">
          <MarketsTable allMarkets={allMarkets} />
        </div>
      </div>

      <DeleteLimitOrderModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        orderId={selectedOrderId}
      />
    </div>
  )
}

export default App
