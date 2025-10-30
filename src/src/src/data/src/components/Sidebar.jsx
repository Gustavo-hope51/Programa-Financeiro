import React from 'react'

export default function Sidebar() {
  return (
    <aside className="w-72 p-4 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center font-bold">FF</div>
        <div>
          <div className="text-sm font-semibold">FinanceFlow</div>
          <div className="text-xs text-slate-300/80">Seu painel financeiro</div>
        </div>
      </div>

      <nav className="space-y-2">
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/4">Dashboard</button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/4">Transações</button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/4">Investimentos</button>
        <button className="w-full text-left py-2 px-3 rounded-lg hover:bg-white/4">Configurações</button>
      </nav>

      <div className="mt-6 text-xs text-slate-300/80">Versão 1.0 — Local demo</div>
    </aside>
  )
}
