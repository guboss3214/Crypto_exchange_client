interface MarketsTableProps {
  allMarkets: any
}

const MarketsTable = ({ allMarkets }: MarketsTableProps) => {
  const marketKeys = Object.keys(allMarkets)

  return (
    <div className="bg-[#1e2329] rounded-xl border border-gray-800 overflow-hidden shadow-xl mt-4">
      <div className="px-6 py-4 border-b border-gray-800">
        <h3 className="font-semibold text-gray-200 text-lg">Market Overview</h3>
      </div>
      <table className="w-full text-left text-sm">
        <thead className="bg-[#161a1e] text-gray-500 uppercase text-[10px] tracking-wider font-bold">
          <tr>
            <th className="px-6 py-4">Pair</th>
            <th className="px-6 py-4">
              Last Price <span className="font-mono text-[10px]">(USDT)</span>
            </th>
            <th className="px-6 py-4 text-right">Last Update</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {marketKeys.map((key) => {
            const market = allMarkets[key]
            const price = market.asks?.[0]?.[0] || '---'

            return (
              <tr
                key={key}
                className="hover:bg-white/5 transition-colors group"
              >
                <td className="px-6 py-4 font-bold text-white group-hover:text-[#F0B90B] transition-colors">
                  {key.replace('_', ' / ')}
                </td>
                <td className="px-6 py-4 font-mono text-green-400">
                  {price}{' '}
                  <span className="text-[10px] text-gray-500">USDT</span>
                </td>

                <td className="px-6 py-4 text-right text-gray-500 text-xs font-mono">
                  {new Date(market.updatedAt).toLocaleTimeString()}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default MarketsTable
