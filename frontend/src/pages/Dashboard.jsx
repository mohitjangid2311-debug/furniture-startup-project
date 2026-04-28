import React, { useState } from 'react';
import AdminDashboard from '../components/AdminDashboard';
import QuotingEngine from '../components/QuotingEngine';
import { Layers, FileText } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('quote');

  return (
    <div className="flex h-screen overflow-hidden bg-neutral-950 text-neutral-200">
      <aside className="w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
            FabricatePro
          </h1>
          <p className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">Quoting Engine</p>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button
            onClick={() => setActiveTab('quote')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
              activeTab === 'quote' 
                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                : 'text-neutral-400 hover:bg-neutral-800/50 border border-transparent'
            }`}
          >
            <FileText size={18} />
            New Quote
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
              activeTab === 'admin' 
                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                : 'text-neutral-400 hover:bg-neutral-800/50 border border-transparent'
            }`}
          >
            <Layers size={18} />
            Manage Inventory
          </button>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto relative">
        {activeTab === 'quote' ? <QuotingEngine /> : <AdminDashboard />}
      </main>
    </div>
  );
};

export default Dashboard;
