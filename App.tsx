
import React, { useState, useEffect } from 'react';
import { View, FaultReport } from './types';
import { FaultForm } from './components/FaultForm';
import { FaultList } from './components/FaultList';
import { Dashboard } from './components/Dashboard';
import { Layout } from './components/Layout';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.DASHBOARD);
  const [reports, setReports] = useState<FaultReport[]>([]);

  // Load reports from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('bus_fault_reports');
    if (saved) {
      try {
        setReports(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse reports", e);
      }
    }
  }, []);

  // Save reports to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('bus_fault_reports', JSON.stringify(reports));
  }, [reports]);

  const handleAddReport = (report: FaultReport) => {
    setReports(prev => [report, ...prev]);
    setView(View.HISTORY);
  };

  const handleDeleteReport = (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
  };

  return (
    <Layout currentView={view} setView={setView}>
      {view === View.DASHBOARD && (
        <Dashboard reports={reports} onNavigateToForm={() => setView(View.REPORT_FORM)} />
      )}
      {view === View.REPORT_FORM && (
        <FaultForm onAddReport={handleAddReport} />
      )}
      {view === View.HISTORY && (
        <FaultList reports={reports} onDeleteReport={handleDeleteReport} />
      )}
    </Layout>
  );
};

export default App;
