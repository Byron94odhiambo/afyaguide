
import React from 'react';
import { Language, AppTranslation, Patient } from './types';

export const TRANSLATIONS: Record<Language, AppTranslation> = {
  en: {
    welcome: "Welcome to AfyaGuide",
    dashboard: "Dashboard",
    patients: "Patient Registry",
    clinicalAssistant: "MedGemma Assistant",
    riskAssessment: "Risk Assessment",
    emergencyProtocols: "Emergency Guide",
    addPatient: "Add Patient",
    riskHigh: "High Risk",
    riskMedium: "Moderate Risk",
    riskLow: "Low Risk",
  },
  sw: {
    welcome: "Karibu kwenye AfyaGuide",
    dashboard: "Dashibodi",
    patients: "Orodha ya Wagonjwa",
    clinicalAssistant: "Msaidizi wa MedGemma",
    riskAssessment: "Tathmini ya Hatari",
    emergencyProtocols: "Mwongozo wa Dharura",
    addPatient: "Ongeza Mgonjwa",
    riskHigh: "Hatari Kubwa",
    riskMedium: "Hatari ya Kati",
    riskLow: "Hatari Ndogo",
  }
};

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: "P-001",
    name: "Amina Wanjiru",
    age: 26,
    gestationalWeeks: 32,
    gravida: 2,
    para: 1,
    phoneNumber: "+254 712 345678",
    location: "Lodwar, Sector A",
    reminders: [
      { id: "R-1", date: "2024-06-10", note: "Routine 4-week checkup", completed: false }
    ],
    history: [
      {
        id: "V-101",
        date: "2024-04-10",
        vitals: { bloodPressureSys: 118, bloodPressureDia: 78, weight: 64, fetalHeartRate: 142 },
        symptoms: [],
        notes: "Healthy progress",
        riskScore: 'low' as const,
        recommendations: ["Continue iron supplements"]
      },
      {
        id: "V-102",
        date: "2024-05-10",
        vitals: { bloodPressureSys: 120, bloodPressureDia: 80, weight: 65, fetalHeartRate: 140 },
        symptoms: [],
        notes: "Normal follow up",
        riskScore: 'low' as const,
        recommendations: ["Next checkup in 4 weeks"]
      }
    ]
  },
  {
    id: "P-002",
    name: "Grace Nabwire",
    age: 21,
    gestationalWeeks: 28,
    gravida: 1,
    para: 0,
    phoneNumber: "+254 798 123456",
    location: "Kakuma Camp",
    reminders: [
      { id: "R-2", date: "2024-05-20", note: "BP re-check", completed: false }
    ],
    history: [
      {
        id: "V-103",
        date: "2024-05-12",
        vitals: { bloodPressureSys: 135, bloodPressureDia: 88, weight: 58, fetalHeartRate: 148 },
        symptoms: ["headache"],
        notes: "Mildly elevated BP with headache. Monitoring for pre-eclampsia.",
        riskScore: 'medium' as const,
        recommendations: ["Rest", "Recheck BP in 3 days"]
      }
    ]
  },
  {
    id: "P-003",
    name: "Mary Atieno",
    age: 34,
    gestationalWeeks: 36,
    gravida: 4,
    para: 3,
    phoneNumber: "+254 722 987654",
    location: "Lodwar Central",
    reminders: [],
    history: [
      {
        id: "V-104",
        date: "2024-05-14",
        vitals: { bloodPressureSys: 165, bloodPressureDia: 105, weight: 72, fetalHeartRate: 135 },
        symptoms: ["headache", "vision"],
        notes: "Severely elevated BP. Signs of severe pre-eclampsia.",
        riskScore: 'high' as const,
        recommendations: ["Immediate referral to District Hospital", "Administer MgSO4 loading dose"]
      }
    ]
  },
  {
    id: "P-004",
    name: "Sarah Mutua",
    age: 19,
    gestationalWeeks: 12,
    gravida: 1,
    para: 0,
    phoneNumber: "+254 701 445566",
    location: "Kalokol Village",
    reminders: [],
    history: [
      {
        id: "V-105",
        date: "2024-05-08",
        vitals: { bloodPressureSys: 110, bloodPressureDia: 70, weight: 52, fetalHeartRate: 155 },
        symptoms: [],
        notes: "First trimester booking. Healthy.",
        riskScore: 'low' as const,
        recommendations: ["Start Folic Acid", "Nutrition counseling"]
      }
    ]
  },
  {
    id: "P-005",
    name: "Fatuma Hassan",
    age: 28,
    gestationalWeeks: 22,
    gravida: 3,
    para: 2,
    phoneNumber: "+254 733 112233",
    location: "Lodwar, Sector C",
    reminders: [],
    history: []
  },
  {
    id: "P-006",
    name: "Elizabeth Wambui",
    age: 38,
    gestationalWeeks: 35,
    gravida: 6,
    para: 5,
    phoneNumber: "+254 755 667788",
    location: "Kanamkemer",
    reminders: [],
    history: [
      {
        id: "V-106",
        date: "2024-04-20",
        vitals: { bloodPressureSys: 125, bloodPressureDia: 82, weight: 78, fetalHeartRate: 140 },
        symptoms: [],
        notes: "Elderly gravida. Monitoring for labor signs.",
        riskScore: 'low' as const,
        recommendations: ["Discuss birth plan", "Identify emergency transport"]
      }
    ]
  },
  {
    id: "P-007",
    name: "Joyce Anyango",
    age: 23,
    gestationalWeeks: 30,
    gravida: 2,
    para: 1,
    phoneNumber: "+254 788 990011",
    location: "Nakwamekwi",
    reminders: [],
    history: [
      {
        id: "V-107",
        date: "2024-05-11",
        vitals: { bloodPressureSys: 130, bloodPressureDia: 85, weight: 62, fetalHeartRate: 144 },
        symptoms: ["edema"],
        notes: "Moderate edema in lower limbs. BP borderline.",
        riskScore: 'medium' as const,
        recommendations: ["Reduce salt intake", "Elevate legs", "Weekly BP checks"]
      }
    ]
  },
  {
    id: "P-008",
    name: "Mercy Cherono",
    age: 25,
    gestationalWeeks: 18,
    gravida: 1,
    para: 0,
    phoneNumber: "+254 700 112233",
    location: "Lodwar West",
    reminders: [],
    history: [
      {
        id: "V-108",
        date: "2024-05-15",
        vitals: { bloodPressureSys: 115, bloodPressureDia: 75, weight: 59, fetalHeartRate: 150 },
        symptoms: [],
        notes: "Second trimester check. Patient feeling fetal movements.",
        riskScore: 'low' as const,
        recommendations: ["Continue routine supplements"]
      }
    ]
  },
  {
    id: "P-009",
    name: "Zainab Omar",
    age: 30,
    gestationalWeeks: 34,
    gravida: 3,
    para: 2,
    phoneNumber: "+254 711 223344",
    location: "Nadapal Village",
    reminders: [
      { id: "R-3", date: "2024-05-16", note: "FHR monitoring follow-up", completed: false }
    ],
    history: [
      {
        id: "V-109",
        date: "2024-05-13",
        vitals: { bloodPressureSys: 142, bloodPressureDia: 92, weight: 68, fetalHeartRate: 115 },
        symptoms: ["pain"],
        notes: "Lower abdominal pain and borderline fetal bradycardia.",
        riskScore: 'high' as const,
        recommendations: ["Urgent fetal monitoring", "Prepare for referral if FHR drops below 110"]
      }
    ]
  },
  {
    id: "P-010",
    name: "Prudence Nekesa",
    age: 22,
    gestationalWeeks: 20,
    gravida: 2,
    para: 1,
    phoneNumber: "+254 744 556677",
    location: "Turkwel",
    reminders: [],
    history: []
  }
];
