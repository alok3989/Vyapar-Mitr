import clsx from 'clsx';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

export default function LedgerTable({ entries }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800 font-heading">Real-time Ledger</h2>
          <p className="text-sm text-slate-500">Recent transactions and updates</p>
        </div>
        <button className="text-sm font-medium text-whatsapp-dark hover:text-whatsapp transition-colors">
          View All
        </button>
      </div>
      
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <th className="px-6 py-4 border-b border-slate-100">Date & Time</th>
              <th className="px-6 py-4 border-b border-slate-100">Description</th>
              <th className="px-6 py-4 border-b border-slate-100">Amount</th>
              <th className="px-6 py-4 border-b border-slate-100">Status</th>
              <th className="px-6 py-4 border-b border-slate-100 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100/80">
            {entries.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                  No records found
                </td>
              </tr>
            ) : (
              entries.map((entry, index) => (
                <tr 
                  key={entry.id} 
                  className={clsx(
                    "hover:bg-slate-50/70 transition-colors group",
                    index === 0 ? "animate-in fade-in slide-in-from-top-2 duration-500 bg-emerald-50/30" : ""
                  )}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 font-medium tracking-tight">
                    {entry.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800 font-medium">
                    {entry.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                    <div className={clsx("flex items-center gap-1", entry.amount > 0 ? "text-emerald-600" : "text-slate-800")}>
                      {entry.amount > 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />}
                      <span>${Math.abs(entry.amount).toFixed(2)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span 
                      className={clsx(
                        "px-2.5 py-1 rounded-full text-xs font-semibold inline-flex items-center border",
                        entry.status === 'Completed' 
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      )}
                    >
                      {entry.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                    <button className="text-slate-400 hover:text-slate-600 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <MoreHorizontal className="w-5 h-5 inline-block" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
