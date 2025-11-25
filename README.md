# 🛡️ OPTIMA - Cybersecurity Risk Management Platform

> **ISO 27001 Compliant Risk Assessment System**

A comprehensive cybersecurity risk management platform designed to help organizations identify, assess, and mitigate security risks in accordance with ISO 27001 and ISO 27005 standards.

---

## 🚀 Quick Start (For Demo)

### Windows Users:
1. Double-click `START_DEMO.bat`
2. Wait for the server to start
3. Browser will open automatically to `http://localhost:5173`

### Manual Start:
```bash
npm install
npm run dev
```

---

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@optima.com | admin123 |
| **Demo** | memonazia020@gmail.com | demo |
| **User** | john.doe@optima.com | demo123 |

---

## ✨ Key Features

### 🔒 **Authentication & Security**
- ✅ JWT-based authentication
- ✅ Secure session management
- ✅ Role-based access control (RBAC)
- ✅ Audit logging for all actions
- ✅ LocalStorage-based session persistence

### 📊 **Dashboard**
- Real-time security metrics
- Critical asset monitoring
- Threat intelligence feed
- Risk assessment overview
- Trend analysis

### 🖥️ **Asset Management**
- Comprehensive asset inventory
- Asset classification (Critical, High, Medium, Low)
- Vulnerability tracking
- Risk score calculation
- Advanced search and filtering

### 🎯 **Threat Intelligence**
- Real-time threat feeds
- External source integration (NIST, CISA, etc.)
- Severity classification
- Affected asset mapping
- IOC (Indicators of Compromise) tracking

### ⚠️ **Risk Assessment (ISO 27005)**
- Risk identification
- Likelihood × Impact analysis
- Risk treatment strategies
- Mitigation tracking
- Residual risk calculation

### 📝 **Audit Log**
- Complete activity tracking
- User action logging
- Security event monitoring
- Compliance reporting
- Export capabilities (CSV, JSON)

### 📄 **Reports**
- Executive summaries
- Risk assessment reports
- Compliance reports (ISO 27001)
- Asset inventory reports
- Multiple export formats (PDF, Excel, CSV)

---

## 🏗️ Technology Stack

- **Frontend:** React 18.3 + TypeScript 5.5
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Build Tool:** Vite 5.4
- **State Management:** React Context API
- **Authentication:** JWT (simulated for demo)
- **Data Storage:** LocalStorage (demo), Ready for PostgreSQL backend

---

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── Login.tsx          # Authentication interface
│   ├── common/
│   │   ├── Header.tsx         # Main navigation header
│   │   └── StatCard.tsx       # Dashboard metric cards
│   └── views/
│       ├── Dashboard.tsx       # Main dashboard
│       ├── AssetManagement.tsx # Asset inventory
│       ├── ThreatIntelligence.tsx # Threat feeds
│       ├── RiskAssessment.tsx  # Risk analysis
│       ├── Reports.tsx         # Report generation
│       └── AuditLog.tsx        # Activity logs
├── contexts/
│   └── AuthContext.tsx        # Authentication state
├── data/
│   └── mockData.ts            # Demo data (10+ assets, 8 threats, etc.)
├── types/
│   └── index.ts               # TypeScript definitions
├── utils/
│   └── demoLogger.ts          # Console logging for demo
├── Web App.tsx                # Main app component
└── main.tsx                   # Application entry point
```

---

## 💾 Data Models

### Assets
- 10+ sample assets (servers, databases, applications, networks)
- Classification: Critical, High, Medium, Low
- Risk scores: 0-10 scale
- Vulnerability tracking

### Threats
- 8 active threat scenarios
- Severity levels: Critical, High, Medium, Low
- Sources: NIST, CISA, Internal SOC
- Real-world threat examples (CVEs, ransomware, APTs)

### Risk Assessments
- 5 detailed risk scenarios
- ISO 27005 methodology
- Likelihood and Impact analysis
- Mitigation strategies
- Status tracking (Identified → Analyzing → Mitigating → Resolved)

### Audit Logs
- 15+ sample audit events
- User actions tracking
- Security events
- System changes

---

## 🎯 ISO 27001 Compliance

### Covered Annex A Controls:
- **A.8.1** - Inventory of Assets
- **A.8.2** - Information Classification
- **A.9.2** - User Access Management
- **A.12.6** - Management of Technical Vulnerabilities
- **A.16.1** - Management of Information Security Incidents
- **A.18.1** - Compliance with Legal and Contractual Requirements

### Risk Management (ISO 27005):
1. ✅ **Risk Identification** - Identify assets, threats, and vulnerabilities
2. ✅ **Risk Analysis** - Calculate likelihood and impact
3. ✅ **Risk Evaluation** - Determine risk levels
4. ✅ **Risk Treatment** - Define mitigation strategies
5. ✅ **Risk Monitoring** - Track mitigation progress

---

## 🎬 Demo Walkthrough

### For Evaluators:
1. **Login** - Use demo credentials, check browser console for authentication logs
2. **Dashboard** - View security metrics and threat intelligence
3. **Assets** - Browse 10+ assets with risk scores
4. **Threats** - Review 8 active threats from various sources
5. **Risk Assessment** - See detailed risk analysis with mitigation plans
6. **Audit Log** - View system activity and security events
7. **User Profile** - Click top-right avatar to see user menu
8. **Logout** - Test secure logout functionality

### Browser Console:
- Open DevTools (F12) → Console tab
- See detailed authentication logs
- View JWT token generation
- Monitor "API" requests (simulated)

---

## 🔧 Development

### Install Dependencies:
```bash
npm install
```

### Run Development Server:
```bash
npm run dev
```

### Build for Production:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```

### Lint Code:
```bash
npm run lint
```

---

## 🚧 Future Enhancements (Backend Integration)

Ready for integration with:
- **Backend API:** Node.js/Express or Python/FastAPI
- **Database:** PostgreSQL with full schema designed
- **Authentication:** Real JWT server with OAuth 2.0
- **Vulnerability Scanners:** Nessus, OpenVAS integration
- **Threat Intel Feeds:** Real-time external feeds
- **SIEM Integration:** Splunk, ELK Stack
- **Compliance Frameworks:** Extended ISO 27001, NIST CSF, CIS Controls

---

## 📚 Documentation

- **[DEMO_GUIDE.md](DEMO_GUIDE.md)** - Comprehensive demo instructions
- **[Backend Architecture]** - Available in conversation history
- **[Database Schema]** - PostgreSQL schema ready for implementation
- **[API Endpoints]** - REST API design documented

---

## 🐛 Troubleshooting

### Server won't start?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Login not working?
- Use exact credentials from above
- Clear browser localStorage: `localStorage.clear()`
- Refresh the page

### Port already in use?
Vite will automatically use the next available port (5174, 5175, etc.)

---

## 📝 Notes

- This is a **demo/evaluation version** with simulated authentication
- All data is **mock data** stored in `src/data/mockData.ts`
- Authentication uses **localStorage** (not production-ready)
- Ready for **backend integration** with provided schemas
- **No real API calls** - all operations are simulated

---

## 📞 Support

For questions or issues:
1. Check `DEMO_GUIDE.md` for detailed instructions
2. Review browser console for authentication details
3. Verify demo credentials are correct
4. Ensure Node.js v18+ is installed

---

## 📜 License

Educational/Demonstration Project - FYP Optima

---

## ✅ Pre-Demo Checklist

- [ ] Node.js installed (v18 or higher)
- [ ] Dependencies installed (`npm install`)
- [ ] Server starts successfully (`npm run dev`)
- [ ] Login page loads properly
- [ ] Demo credentials work
- [ ] All 6 menu tabs are accessible
- [ ] Browser console shows authentication logs
- [ ] Can logout and login again

---

**🎓 Built for Final Year Project (FYP) - Cybersecurity Risk Management**

**🔒 ISO 27001 & ISO 27005 Compliant Design**

**✨ Ready for Evaluation!**

