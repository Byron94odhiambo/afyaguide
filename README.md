# AfyaGuide: Maternal Health Assistant

<div align="center">
  <img width="120" height="120" alt="AfyaGuide Logo" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
  
  **An AI-powered clinical decision support tool for Community Health Workers in rural Kenya, specialized in maternal health and risk stratification.**
  
  ![React](https://img.shields.io/badge/React-19.2.3-blue)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue)
  ![Vite](https://img.shields.io/badge/Vite-6.2.0-purple)
  ![Gemini AI](https://img.shields.io/badge/Gemini-AI-orange)
</div>

## 🌍 Overview

AfyaGuide is a comprehensive maternal health assistant designed specifically for Community Health Workers (CHWs) operating in rural Kenya. The application provides AI-powered clinical decision support, risk assessment tools, and emergency protocols to improve maternal health outcomes in underserved communities.

### Key Features

- 🏥 **Patient Management System** - Comprehensive patient records with visit history tracking
- 🧠 **AI-Powered Clinical Assistant** - Gemini AI integration for clinical guidance and recommendations
- 📊 **Risk Assessment Tools** - Automated risk stratification for maternal health cases
- 🚨 **Emergency Protocols** - Quick access to emergency procedures and contact information
- 📱 **Responsive Design** - Mobile-optimized interface for field use
- 🌐 **Bilingual Support** - English and Swahili language options
- 🔒 **Secure Data Storage** - Local storage with encryption for patient privacy
- 📈 **Analytics Dashboard** - Visual insights into patient populations and trends

## 🚀 Quick Start

### Prerequisites

- **Node.js** (version 18+ recommended)
- **NPM** package manager
- **Gemini API Key** (for AI features)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd afyaguide_-maternal-health-assistant
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment:**
   - Create a `.env.local` file in the root directory
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:5173` to access the application

## 🏗️ Architecture

### Technology Stack

- **Frontend Framework:** React 19.2.3 with TypeScript
- **Build Tool:** Vite 6.2.0
- **UI Components:** Custom components with Lucide React icons
- **AI Integration:** Google Gemini AI (@google/genai)
- **Charts:** Recharts for data visualization
- **Styling:** Tailwind CSS (utility-first approach)

### Project Structure

```
afyaguide_-maternal-health-assistant/
├── components/           # React components
│   ├── CHWProfile.tsx   # Community Health Worker profile
│   ├── ClinicalAssistant.tsx  # AI-powered assistant
│   ├── Dashboard.tsx    # Main dashboard with analytics
│   ├── EmergencyProtocols.tsx # Emergency procedures
│   ├── Login.tsx        # Authentication component
│   ├── Notifications.tsx # Alert and notification system
│   ├── PatientList.tsx  # Patient management interface
│   └── RiskAssessment.tsx # Risk stratification tools
├── services/            # External service integrations
│   └── geminiService.ts # Gemini AI service layer
├── App.tsx             # Main application component
├── constants.tsx       # App constants and translations
├── types.ts           # TypeScript type definitions
├── index.tsx          # Application entry point
├── index.html         # HTML template
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite build configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📱 Features Deep Dive

### Patient Management
- **Complete Patient Profiles:** Track personal information, pregnancy history, and medical records
- **Visit History:** Detailed documentation of each patient encounter
- **Risk Tracking:** Monitor and categorize patients by risk level (low, medium, high)

### AI Clinical Assistant
- **Gemini Integration:** Leverages Google's Gemini AI for clinical decision support
- **Symptom Analysis:** AI-powered interpretation of patient symptoms
- **Treatment Recommendations:** Evidence-based suggestions for patient care

### Risk Assessment
- **Automated Scoring:** Calculate risk scores based on patient vitals and symptoms
- **Visual Indicators:** Color-coded system for quick risk identification
- **Historical Tracking:** Monitor risk progression over time

### Emergency Protocols
- **Quick Reference:** Instant access to emergency procedures
- **Contact Information:** Emergency contact numbers and referral pathways
- **Protocol Guides:** Step-by-step emergency management instructions

### Dashboard Analytics
- **Patient Statistics:** Overview of total patients, risk distribution, and assessments
- **Visual Charts:** Interactive charts showing patient demographics and trends
- **Real-time Updates:** Live data refresh as new patients and visits are added

## 🌐 Internationalization

AfyaGuide supports bilingual operation:
- **English** - Primary interface language
- **Swahili** - Local language support for Kenyan CHWs

Language switching is available throughout the application with a single click.

## 🔒 Security & Privacy

- **Local Storage:** Patient data stored locally on device
- **No Cloud Sync:** Ensures patient privacy by keeping data on-device
- **Secure Authentication:** Simple but secure login system
- **Data Encryption:** Built-in security measures for sensitive information

## 🤝 Contributing

This project is designed for humanitarian use in rural healthcare settings. Contributions should focus on:
- Improving clinical decision support
- Enhancing user experience for low-resource environments
- Adding relevant maternal health features
- Optimizing performance for mobile devices

## 📄 License

This project is designed for humanitarian healthcare use. Please ensure any modifications maintain the focus on improving maternal health outcomes in underserved communities.

## 🆘 Support

For technical support or feature requests, please refer to the application documentation or contact the development team.

---

**AfyaGuide** - Empowering Community Health Workers with AI-assisted maternal health tools for better outcomes in rural Kenya.