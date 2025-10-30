import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import OverviewCards from './components/OverviewCards'
import TransactionsTable from './components/TransactionsTable'
import PortfolioChart from './components/PortfolioChart'
import { overview as sampleOverview, transactions as sampleTx, portfolioSeries } from './data/sampleData'

export default function App() {
  const [overview, setOverview] = useState(sampleOverview)
  const [transactions, setTransactions] = useState(sampleTx)

  // persist simple data locally for demo
  useEffect(() => {
    const saved = localStorage.getItem('ff_transactions')
    if (saved) setTransactions(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('ff_transactions', JSON.stringify(transactions))
  }, [transactions])

  function addTransaction(tx) {
    setTransactions(prev => [{ ...tx, id: Date.now() }, ...prev])
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden md:block md:w-72 p-6">
        <Sidebar />
      </div>

      <main className="flex-1 p-6">
        <Header balance={overview.balance} />

        <div className="mt-6 space-y-6">
          <OverviewCards overview={overview} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <PortfolioChart series={portfolioSeries} />

              <TransactionsTable items={transactions} />
            </div>

            <div className="space-y-4">
              <div className="card">
                <div className="font-semibold mb-2">Adicionar transação (demo)</div>
                <AddTxForm onAdd={(tx) => addTransaction(tx)} />
              </div>

              <div className="card">
                <div className="font-semibold mb-2">Resumo rápido</div>
                <div className="text-sm">Investimentos: R$ {overview.investments.toLocaleString(undefined, {minimumFractionDigits:2})}</div>
                <div className="text-sm">Último aporte: —</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function AddTxForm({ onAdd }) {
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')

  function submit(e) {
    e.preventDefault()
    const n = parseFloat(amount)
    if (!desc || !date || Number.isNaN(n)) return alert('Preencha todos os campos corretamente')
    onAdd({ desc, amount: n, date, type: n < 0 ? 'expense' : 'income' })
    setDesc(''); setAmount(''); setDate('')
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Descrição" className="w-full p-2 rounded-md bg-white/5" />
      <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Valor (use - para despesa)" className="w-full p-2 rounded-md bg-white/5" />
      <input value={date} onChange={e=>setDate(e.target.value)} type="date" className="w-full p-2 rounded-md bg-white/5" />
      <button type="submit" className="w-full py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 font-semibold">Adicionar</button>
    </form>
  )
}
