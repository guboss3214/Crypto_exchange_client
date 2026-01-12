# 📄 Frontend — Advanced Trading Terminal

## 🚀 Live Demo

**CLIENT:** [https://crypto-exchange-client-psi.vercel.app/](https://crypto-exchange-client-psi.vercel.app/)  
**SERVER:**[https://crypto-exchange-back-1.onrender.com](https://crypto-exchange-back-1.onrender.com)

**Backend Source Code (GitHub):** [https://github.com/guboss3214/Crypto_exchange-back](https://github.com/guboss3214/Crypto_exchange-back)

_Note: The backend is hosted on a free tier and may take 30-60 seconds to spin up on the first request._

## Professional Crypto Trading Interface & Matching Engine Simulator

A high-fidelity trading terminal simulation featuring a **real-time client-side Matching Engine**, advanced **orderbook analytics**, and deep integration with **live market data**.

---

## Overview

This frontend application simulates professional trading behavior by combining real-time market streams with a locally executed matching engine. It is designed to demonstrate deep understanding of **market microstructure**, **order execution mechanics**, and **state synchronization**.

---

## Core Engineering & Logic

### Client-Side Matching Engine

The core of the application:

- Monitors real-time price streams
- Executes local **Limit Orders (BUY / SELL)**
- Triggers execution immediately when market price reaches the user-defined `targetPrice`

---

### L2 Orderbook Processing

Custom orderbook depth algorithm that:

- Iterates through **Asks / Bids**
- Simulates real liquidity consumption
- Calculates:
  - **Slippage**
  - **Average Execution Price**
- Accurately reflects real-market execution behavior

---

### Synchronous State Management

Unified state architecture ensures perfect synchronization between:

- TradingView Chart
- Orderbook
- Swap / Order Panel

State remains consistent when switching between different trading pairs.

---

### Financial Risk Validation

#### Invalid Price Prevention

- Blocks limit orders that would execute immediately as market orders

#### Cost Calculation

- Real-time commission calculation (**0.1%**)
- Dynamic **Price Impact** metrics

---

### Persistence

- Persistent trade history
- Saved order states
- Optimized **LocalStorage** integration for performance and reliability

---

## 🛠 Tech Stack

- **Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS (Professional Dark Mode)
- **Icons:** Lucide React
- **Charting:** TradingView Advanced Real-Time Widget

---

## Purpose

Built to demonstrate:

- Trading system logic
- Matching engine fundamentals
- Orderbook mechanics
- Professional-grade frontend architecture
