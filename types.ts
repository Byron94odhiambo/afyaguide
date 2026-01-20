
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Vitals {
  bloodPressureSys: number;
  bloodPressureDia: number;
  weight: number;
  fundalHeight?: number;
  fetalHeartRate?: number;
  temperature?: number;
}

export interface Visit {
  id: string;
  date: string;
  vitals: Vitals;
  symptoms: string[];
  notes: string;
  riskScore: RiskLevel;
  recommendations: string[];
}

export interface Reminder {
  id: string;
  date: string;
  note: string;
  completed: boolean;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gestationalWeeks: number;
  gravida: number; // Number of pregnancies
  para: number; // Number of births
  history: Visit[];
  reminders: Reminder[];
  phoneNumber: string;
  location: string;
}

export type Language = 'en' | 'sw';

export interface AppTranslation {
  welcome: string;
  dashboard: string;
  patients: string;
  clinicalAssistant: string;
  riskAssessment: string;
  emergencyProtocols: string;
  addPatient: string;
  riskHigh: string;
  riskMedium: string;
  riskLow: string;
}
