
import React from 'react';
import { FaultReport } from '../types';

interface FaultListProps {
  reports: FaultReport[];
  onDeleteReport: (id: string) => void;
}

const getPriorityBadge = (priority: FaultReport['priority']) => {
  switch (priority) {
    case 'Kritiek': return 'bg-red-500 text-white';
    case 'Hoog': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'Gemiddeld': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Laag': return 'bg-green-100 text-green-700 border-green-200';
    default: return 'bg-slate-100 text-slate-700';
  }
};

export const FaultList: React.FC<FaultListProps> = ({ reports, onDeleteReport }) => {
  if (reports.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800">Geen meldingen gevonden</h3>
        <p className="text-slate-500">Er zijn nog geen storingen gerapporteerd.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {reports.map((report) => (
        <div 
          key={report.id} 
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group flex flex-col md:flex-row md:items-center gap-6"
        >
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-bold text-lg text-slate-900 px-3 py-1 bg-slate-100 rounded-lg">Bus {report.busNumber}</span>
              <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full border ${getPriorityBadge(report.priority)}`}>
                {report.priority}
              </span>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full border border-slate-100 italic">
                {report.category}
              </span>
            </div>
            <p className="text-slate-700 text-base leading-relaxed mb-4">{report.description}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {report.name}
              </div>
              <div className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {new Date(report.timestamp).toLocaleString('nl-NL', { 
                  day: '2-digit', 
                  month: 'short', 
                  year: 'numeric', 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => onDeleteReport(report.id)}
            className="self-start md:self-center p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            title="Verwijder melding"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
};
