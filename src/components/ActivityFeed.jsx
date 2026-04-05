import { Activity, UserPlus, Server, CreditCard } from 'lucide-react';
import clsx from 'clsx';

export default function ActivityFeed({ feed }) {
  const getIconInfo = (type) => {
    switch (type) {
      case 'user':
        return { icon: UserPlus, color: 'bg-blue-100 text-blue-600 border-blue-200' };
      case 'system':
        return { icon: Server, color: 'bg-slate-100 text-slate-600 border-slate-200' };
      case 'payment':
        return { icon: CreditCard, color: 'bg-emerald-100 text-emerald-600 border-emerald-200' };
      default:
        return { icon: Activity, color: 'bg-purple-100 text-purple-600 border-purple-200' };
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-800 font-heading flex items-center gap-2">
          <Activity className="w-5 h-5 text-whatsapp-dark" />
          Marketplace Feed
        </h2>
      </div>
      
      <div className="p-6 flex-1 overflow-y-auto relative">
        <div className="absolute left-[38px] top-6 bottom-6 w-px bg-slate-100 z-0"></div>
        
        <div className="space-y-6 relative z-10">
          {feed.map((item, index) => {
            const { icon: Icon, color } = getIconInfo(item.type);
            
            return (
              <div 
                key={item.id} 
                className={clsx(
                  "flex gap-4 group",
                  index === 0 && item.time === 'Just now' ? "animate-in slide-in-from-left-4 fade-in duration-500" : ""
                )}
              >
                <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center border shrink-0 outline outline-4 outline-white shadow-sm ring-2 ring-transparent transition-all group-hover:ring-slate-100", color)}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 pt-1.5 pb-2">
                  <p className="text-sm font-medium text-slate-800 leading-snug">
                    {item.desc}
                  </p>
                  <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                    {item.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
