import React from 'react'

export default function Header({ balance }) {
  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold">Olá, Comandante 👋</h1>
        <p className="text-sm text-slate-300/80">Visão geral das suas finanças</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-xs text-slate-300/80">Saldo disponível</div>
          <div className="font-semibold text-xl">R$ {balance.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})}</div>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/6 flex items-center justify-center">A</div>
      </div>
    </header>
  )
}
