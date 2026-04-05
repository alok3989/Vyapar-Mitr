import { useState, useEffect } from 'react';
import WhatsAppSimulator from './components/WhatsAppSimulator';
import Dashboard from './components/Dashboard';

const INITIAL_LEDGER = [
  { id: 1, date: '2023-11-20 09:12 AM', description: 'Monthly Cloud Hosting', amount: -150.00, status: 'Completed' },
  { id: 2, date: '2023-11-20 10:45 AM', description: 'Payment from Client A', amount: 3500.00, status: 'Completed' },
  { id: 3, date: '2023-11-21 02:30 PM', description: 'Software License', amount: -85.50, status: 'Pending' },
  { id: 4, date: '2023-11-21 04:15 PM', description: 'Payment from Client B', amount: 1250.00, status: 'Completed' },
  { id: 5, date: '2023-11-22 08:00 AM', description: 'Office Supplies', amount: -45.20, status: 'Completed' },
];

const INITIAL_METRICS = {
  totalOrders: 142,
  revenueToday: 12500,
  pendingTasks: 8,
  satisfaction: 98,
};

const INITIAL_FEED = [
  { id: 1, time: '10 mins ago', desc: 'System update completed successfully.', type: 'system' },
  { id: 2, time: '25 mins ago', desc: 'New user registered: sarah.j@example.com', type: 'user' },
  { id: 3, time: '1 hour ago', desc: 'Payment of $1,250 received.', type: 'payment' },
];

function App() {
  const [ledgerEntries, setLedgerEntries] = useState(INITIAL_LEDGER);
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [activityFeed, setActivityFeed] = useState(INITIAL_FEED);

  // Auto-feed simulation
  useEffect(() => {
    const feedInterval = setInterval(() => {
      const randomActivities = [
        { desc: 'New inquiry from website form.', type: 'user' },
        { desc: 'Automated backup completed.', type: 'system' },
        { desc: 'Analytics report generated.', type: 'system' },
        { desc: 'New order #1042 placed.', type: 'payment' },
      ];
      const randomActivity = randomActivities[Math.floor(Math.random() * randomActivities.length)];
      
      setActivityFeed(prev => [{
        id: Date.now(),
        time: 'Just now',
        ...randomActivity
      }, ...prev].slice(0, 8)); // Keep last 8 items
      
    }, 45000); // Every 45 seconds

    return () => clearInterval(feedInterval);
  }, []);

  const handleKeywordMatch = (keyword, message) => {
    console.log(`[App] Keyword detected: "${keyword}" in message: "${message}"`);
    
    // Determine action based on keyword
    let amount = 0;
    let description = '';
    
    const lowerMessage = message.toLowerCase();
    
    // Very simple mock extraction of price if present (like "$500")
    const priceMatch = message.match(/\$[\d,]+(\.\d{2})?/);
    const mockPrice = priceMatch ? parseFloat(priceMatch[0].replace('$', '').replace(',', '')) : 99.00;

    if (keyword === 'purchase' || keyword === 'order') {
      amount = mockPrice;
      description = `New Order via WhatsApp`;
      
      // Update metrics
      setMetrics(prev => ({
        ...prev,
        totalOrders: prev.totalOrders + 1,
        revenueToday: prev.revenueToday + amount
      }));
      
    } else if (keyword === 'payment') {
      amount = mockPrice;
      description = `Payment Received`;
      
      setMetrics(prev => ({
        ...prev,
        revenueToday: prev.revenueToday + amount,
        pendingTasks: Math.max(0, prev.pendingTasks - 1)
      }));
    }

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateString = now.toISOString().split('T')[0];

    // Add to ledger
    setLedgerEntries(prev => [{
      id: Date.now(),
      date: `${dateString} ${timeString}`,
      description,
      amount,
      status: 'Completed'
    }, ...prev]);

    // Add to activity feed
    setActivityFeed(prev => [{
      id: Date.now() + 1,
      time: 'Just now',
      desc: `Automated: ${description} of $${amount.toFixed(2)} processed.`,
      type: 'payment'
    }, ...prev].slice(0, 8));
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-100">
      {/* Left Column: WhatsApp Simulator */}
      <div className="w-[400px] flex-shrink-0 border-r border-slate-200 bg-chat-bg shadow-lg z-10 flex items-center justify-center p-4">
         <WhatsAppSimulator onKeywordMatch={handleKeywordMatch} />
      </div>

      {/* Right Column: SaaS Dashboard */}
      <div className="flex-1 overflow-y-auto w-full">
        <Dashboard 
          metrics={metrics} 
          ledgerEntries={ledgerEntries} 
          activityFeed={activityFeed} 
        />
      </div>
    </div>
  );
}

export default App;
