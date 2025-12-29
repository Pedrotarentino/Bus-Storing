
import React, { useState } from 'react';
import { FaultReport } from '../types';
import { analyzeFault } from '../services/geminiService';

interface FaultFormProps {
  onAddReport: (report: FaultReport) => void;
}

export const FaultForm: React.FC<FaultFormProps> = ({ onAddReport }) => {
  const [formData, setFormData] = useState({
    name: '',
    busNumber: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.busNumber || !formData.description) {
      setError("Vul alle verplichte velden in.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Analyze the description using Gemini
      const analysis = await analyzeFault(formData.description);

      const newReport: FaultReport = {
        id: crypto.randomUUID(),
        name: formData.name,
        busNumber: formData.busNumber,
        description: formData.description,
        timestamp: new Date().toISOString(),
        category: analysis.category,
        priority: analysis.priority
      };

      onAddReport(newReport);
      setFormData({ name: '', busNumber: '', description: '' });
    } catch (err) {
      setError("Er is een fout opgetreden bij het verwerken van de melding.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
      <div className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Uw Naam</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                placeholder="Jan de Vries"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Bus Nummer</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                placeholder="Bijv. 4021"
                value={formData.busNumber}
                onChange={e => setFormData({ ...formData, busNumber: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Omschrijving Storing</label>
            <textarea
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
              placeholder="Wat is het probleem? (Bijv. De achterdeur sluit niet goed)"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-3 ${
                isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
              }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Melding Analyseren...
                </>
              ) : (
                'Storing Rapporteren'
              )}
            </button>
            <p className="text-center text-xs text-slate-400">
              * Datum en tijd worden automatisch opgeslagen bij verzending.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
