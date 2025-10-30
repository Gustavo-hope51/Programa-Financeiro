import React from 'react'

export default function OverviewCards({ overview }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card">
        <div className="text-sm text-slate-300/80">Saldo</div>
        <div className="text-2xl font-bold">R$ {overview.balance.toLocaleString(undefined, {minimumFractionDigits:2})}</div>
      </div>

      <div className="card">
        <div className="text-sm text-slate-300/80">Receita (mês)</div>
        <div className="text-2xl font-bold">R$ {overview.incomeMonth.toLocaleString(undefined, {minimumFractionDigits:2})}</div>
      </div>

      <div className="card">
        <div className="text-sm text-slate-300/80">Despesas (mês)</div>
        <div className="text-2xl font-bold">R$ {overview.expensesMonth.toLocaleString(undefined, {minimumFractionDigits:2})}</div>
      </div>
    </div>
  )
}
