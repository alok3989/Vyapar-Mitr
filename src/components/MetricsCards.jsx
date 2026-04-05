import { ShoppingCart, DollarSign, ListTodo, Smile, TrendingUp } from 'lucide-react';

export default function MetricsCards({ metrics }) {
  const cards = [
    {
      title: 'Total Orders',
      value: metrics.totalOrders,
      icon: ShoppingCart,
      color: 'bg-blue-50 text-blue-600',
      trend: '+12%',
    },
    {
      title: 'Revenue Today',
      value: `$${metrics.revenueToday.toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-emerald-50 text-emerald-600',
      trend: '+4.5%',
    },
    {
      title: 'Pending Tasks',
      value: metrics.pendingTasks,
      icon: ListTodo,
      color: 'bg-amber-50 text-amber-600',
      trend: '-2',
    },
    {
      title: 'Satisfaction',
      value: `${metrics.satisfaction}%`,
      icon: Smile,
      color: 'bg-purple-50 text-purple-600',
      trend: '+1.2%',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div 
            key={idx} 
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all group overflow-hidden relative"
          >
            {/* Background decorative blob */}
            <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl ${card.color.split(' ')[0]}`}></div>
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">{card.title}</p>
                <h3 className="text-3xl font-bold font-heading text-slate-800 tracking-tight transition-all duration-300 transform group-hover:-translate-y-0.5">
                  {card.value}
                </h3>
              </div>
              <div className={`p-3 rounded-xl ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
            
            <div className="mt-4 flex items-center text-sm font-medium relative z-10">
              <span className={`flex items-center gap-1 ${card.trend.startsWith('+') ? 'text-emerald-600' : 'text-slate-500'}`}>
                {card.trend.startsWith('+') && <TrendingUp className="w-3.5 h-3.5" />}
                {card.trend}
              </span>
              <span className="text-slate-400 ml-2">vs last week</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
