export const calculateExecutionPrice = (
  amountUsdt: number,
  asks: [string, string][]
) => {
  let remainingUsdt = amountUsdt
  let totalWbt = 0

  for (const [priceStr, volumeStr] of asks) {
    const price = parseFloat(priceStr)
    const volume = parseFloat(volumeStr)
    const costInThisLevel = price * volume

    if (remainingUsdt <= costInThisLevel) {
      totalWbt += remainingUsdt / price
      remainingUsdt = 0
      break
    } else {
      totalWbt += volume
      remainingUsdt -= costInThisLevel
    }
  }

  const avgPrice = amountUsdt / totalWbt
  const slippage =
    ((avgPrice - parseFloat(asks[0][0])) / parseFloat(asks[0][0])) * 100

  return { totalWbt, avgPrice, slippage }
}
