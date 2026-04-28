import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const [materials, setMaterials] = useState([]);
  const [processes, setProcesses] = useState([]);
  const [tab, setTab] = useState('materials');

  const fetchMaterials = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/materials');
      setMaterials(res.data);
    } catch(e) { console.error(e); }
  };

  const fetchProcesses = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/processes');
      setProcesses(res.data);
    } catch(e) { console.error(e); }
  };

  useEffect(() => {
    fetchMaterials();
    fetchProcesses();
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Admin Management</h2>
        <p className="text-neutral-400 mt-2">Manage your inventory, prices, and processes globally.</p>
      </div>

      <div className="flex gap-4 border-b border-neutral-800 pb-2">
        <button 
          onClick={() => setTab('materials')} 
          className={`px-4 py-2 font-medium rounded-lg transition-colors ${tab === 'materials' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
        >
          Materials
        </button>
        <button 
          onClick={() => setTab('processes')} 
          className={`px-4 py-2 font-medium rounded-lg transition-colors ${tab === 'processes' ? 'bg-neutral-800 text-white' : 'text-neutral-500 hover:text-neutral-300'}`}
        >
          Processes
        </button>
      </div>

      <div className="glass-panel p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold capitalize">{tab}</h3>
          <button className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-lg shadow-rose-500/20">
            <Plus size={18} />
            Add New
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-900 text-neutral-400 uppercase text-xs tracking-wider border-b border-neutral-800">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">{tab === 'materials' ? 'Thickness (mm)' : 'Price Type'}</th>
                <th className="px-6 py-4 font-medium text-right">Price</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/60">
              {(tab === 'materials' ? materials : processes).map((item) => (
                <tr key={item._id} className="hover:bg-neutral-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-neutral-200">{item.name}</td>
                  <td className="px-6 py-4 text-neutral-400">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${item.category === 'Glass' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400">{item.thickness || item.priceType}</td>
                  <td className="px-6 py-4 text-right text-emerald-400 font-medium">
                    ${tab === 'materials' ? item.pricePerSqM : item.price}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button className="text-neutral-500 hover:text-blue-400 transition-colors"><Edit2 size={16} /></button>
                    <button className="text-neutral-500 hover:text-rose-400 transition-colors"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
              {((tab === 'materials' ? materials : processes).length === 0) && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-neutral-500">
                    No {tab} found. Click "Add New" to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
