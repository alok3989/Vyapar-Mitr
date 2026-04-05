import MetricsCards from './MetricsCards';
import LedgerTable from './LedgerTable';
import ActivityFeed from './ActivityFeed';
import { Bell, Search, UserCircle, LayoutDashboard } from 'lucide-react';

export default function Dashboard({ metrics, ledgerEntries, activityFeed }) {
  return (
    <div className="min-h-full p-8 font-sans bg-dashboard-bg flex flex-col gap-8">
      {/* Top Navigation / Header */}
      <header className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 text-slate-800">
          <div className="bg-whatsapp/10 p-2 rounded-xl">
            <LayoutDashboard className="w-6 h-6 text-whatsapp-dark" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-heading">Vyapar-Mitr Hub</h1>
            <p className="text-xs text-slate-500 font-medium">Business Operations Overview</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:flex items-center">
            <Search className="w-4 h-4 absolute left-3 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search data..." 
              className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-full text-sm outline-none focus:ring-2 focus:ring-whatsapp/20 transition-all w-64 text-slate-700" 
            />
          </div>
          <button className="relative p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-600">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
          <button className="flex items-center gap-2 pl-2">
            <div className="text-right hidden lg:block">
              <p className="text-sm font-semibold text-slate-800">Demo Admin</p>
              <p className="text-xs text-slate-500">Superuser</p>
            </div>
            <UserCircle className="w-9 h-9 text-slate-600" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col gap-8">
        {/* Metrics Row */}
        <section>
          <MetricsCards metrics={metrics} />
        </section>

        {/* Bottom Split (Table + Feed) */}
        <section className="flex flex-col xl:flex-row gap-8">
          <div className="flex-1 xl:w-2/3">
            <LedgerTable entries={ledgerEntries} />
          </div>
          <div className="w-full xl:w-1/3">
            <ActivityFeed feed={activityFeed} />
          </div>
        </section>
      </main>

    </div>
  );
}
