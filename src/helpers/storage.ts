import type { LimitOrder } from '../interfaces/LimitOrder'

const STORAGE_KEY = 'limit_orders'

export const OrderService = {
  getOrders: (): LimitOrder[] => {
    const orders = localStorage.getItem(STORAGE_KEY)
    return orders ? JSON.parse(orders) : []
  },

  saveOrder: (order: LimitOrder): void => {
    const orders = OrderService.getOrders()
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...orders, order]))
  },

  cancelOrder: (id: number): LimitOrder[] => {
    const filtered = OrderService.getOrders().filter((o) => o.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return filtered
  },

  updateStatus: (id: number, status: 'completed'): LimitOrder[] => {
    const orders = OrderService.getOrders().map((o) =>
      o.id === id ? { ...o, status } : o
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
    return orders
  },
}
