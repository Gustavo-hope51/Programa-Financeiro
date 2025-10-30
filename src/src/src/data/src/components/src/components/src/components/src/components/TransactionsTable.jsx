import React from 'react'

export default function TransactionsTable({ items }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">Transações recentes</div>
        <div className="text-sm text-slate-300/80">{items.length} itens</div>
      </div>

      <table className="w-full table-auto text-left">
        <thead className="text-slate-300/80 text-xs">
          <tr>
            <th className="py-2">Data</th>
            <th className="py-2">Descrição</th>
            <th className="py-2">Valor</th>
          </tr>
        </thead>
        <tbody>
          {items.map(tx => (
            <tr key={tx.id} className="border-t border-white/6">
              <td className="py-2 text-sm">{tx.date}</td>
              <td className="py-2 text-sm">{tx.desc}</td>
              <td className={`py-2 text-sm font-medium ${tx.amount<0 ? 'text-rose-400' : 'text-emerald-300'}`}>
                {tx.amount < 0 ? '-' : ''}R$ {Math.abs(tx.amount).toLocaleString(undefined, {minimumFractionDigits:2})}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
