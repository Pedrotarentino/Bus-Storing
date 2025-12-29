
import React from 'react';
import { FaultReport } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  reports: FaultReport[];
  onNavigateToForm: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ reports, onNavigateToForm }) => {
  const criticalCount = reports.filter(r => r.priority === 'Kritiek').length;
  const highCount = reports.filter(r => r.priority === 'Hoog').length;
  
  // Prepare data for category chart
  const categoryCounts = reports.reduce((acc: any, report) => {
    acc[report.category] = (acc[report.category] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    count: categoryCounts[cat]
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium">Totaal Meldingen</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-4xl font-bold text-slate-900">{reports.length}</h3>
            <span className="text-blue-500 text-sm font-semibold">+12% vs vorig week</span>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium">Kritieke Problemen</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className={`text-4xl font-bold ${criticalCount > 0 ? 'text-red-500' : 'text-slate-900'}`}>
              {criticalCount}
            </h3>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${criticalCount > 0 ? 'bg-red-50' : 'bg-slate-50'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${criticalCount > 0 ? 'text-red-500' : 'text-slate-300'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center">
          <button 
            onClick={onNavigateToForm}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-blue-200 flex items-center gap-2 active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Nieuwe Melding
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h4 className="text-lg font-bold text-slate-800 mb-6">Storingen per Categorie</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h4 className="text-lg font-bold text-slate-800 mb-6">Laatste Activiteiten</h4>
          <div className="space-y-4">
            {reports.length > 0 ? (
              reports.slice(0, 4).map((r) => (
                <div key={r.id} className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                    r.priority === 'Kritiek' ? 'bg-red-500' : 'bg-blue-400'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-800">Bus {r.busNumber} - {r.category}</p>
                    <p className="text-xs text-slate-500 line-clamp-1">{r.description}</p>
                  </div>
                  <span className="text-xs text-slate-400 whitespace-nowrap">
                    {new Date(r.timestamp).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-sm text-center py-10">Geen recente activiteiten.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
