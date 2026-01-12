export interface LimitOrder {
  id: number
  targetPrice: number
  amount: string
  side: 'BUY' | 'SELL'
  currency: string
  status: 'pending' | 'completed'
}
