
export interface FaultReport {
  id: string;
  name: string;
  busNumber: string;
  description: string;
  timestamp: string;
  category: string;
  priority: 'Laag' | 'Gemiddeld' | 'Hoog' | 'Kritiek';
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  REPORT_FORM = 'REPORT_FORM',
  HISTORY = 'HISTORY'
}
