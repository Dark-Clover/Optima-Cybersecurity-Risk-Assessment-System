# 🛡️ OPTIMA - Cybersecurity Risk Management Platform

## Demo Guide for Evaluators

### 🚀 Quick Start

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Application:**
   ```bash
   npm run dev
   ```

3. **Access the Platform:**
   - Open your browser to: `http://localhost:5173`
   - You will see the **Login Page**

---

## 🔐 Demo Login Credentials

### Option 1: Admin Account
- **Email:** `admin@optima.com`
- **Password:** `admin123`
- **Role:** Administrator (Full Access)

### Option 2: Quick Demo Account
- **Email:** `memonazia020@gmail.com`
- **Password:** `demo`
- **Role:** Administrator

### Option 3: Standard User
- **Email:** `john.doe@optima.com`
- **Password:** `demo123`
- **Role:** Security Analyst

---

## ✨ Key Features to Demonstrate

### 1. **Authentication System** ✅
- ✅ Secure login with email/password
- ✅ JWT token generation (visible in browser console)
- ✅ Session management via localStorage
- ✅ User profile display in header
- ✅ Secure logout functionality

**How to Show:**
- Open browser DevTools (F12) → Console tab
- Login and see authentication logs:
  ```
  ✅ Authentication Successful
  🔐 JWT Token: eyJzdWIiOiJ1c2VyLTAwMSIsImVt...
  👤 User: admin@optima.com
  🎭 Role: admin
  ```

### 2. **Dashboard** 📊
- Real-time security metrics
- Critical assets monitoring
- Vulnerable assets tracking
- Active threat intelligence feed
- Risk assessment overview

**Key Metrics:**
- Critical Assets: 6
- Vulnerable Assets: 3
- Active Mitigations: 3
- Average Risk Score: 5.4

### 3. **Asset Management** 🖥️
- Comprehensive asset inventory (10+ assets)
- Asset types: Servers, Databases, Applications, Networks, Endpoints
- Criticality levels: Critical, High, Medium, Low
- Real-time vulnerability tracking
- Advanced search and filtering

**Sample Assets:**
- Production Database Server (Risk: 8.5 - Critical)
- Web Application Server (Risk: 3.2 - Secure)
- Email Server (Risk: 7.2 - Vulnerable)
- VPN Gateway (Risk: 3.5 - Secure)

### 4. **Threat Intelligence** 🎯
- 8+ active threat feeds
- Real-time threat monitoring
- Severity classification (Critical/High/Medium/Low)
- External threat sources (NIST, CISA, Internal SOC)
- Affected asset mapping

**Notable Threats:**
- CVE-2024-9999: PostgreSQL Authentication Bypass
- BlackCat Ransomware Campaign
- Microsoft Exchange Zero-Day Exploit
- APT41 Infrastructure Detection

### 5. **Risk Assessment** ⚠️
- ISO 27005 compliant risk methodology
- Likelihood × Impact analysis
- 5+ detailed risk assessments
- Mitigation strategies
- Assignment tracking
- Risk scoring (0-10 scale)

**Risk Status Tracking:**
- Identified → Analyzing → Mitigating → Resolved

### 6. **Reports** 📄
- Executive Summary Reports
- Risk Assessment Reports
- Compliance Reports (ISO 27001)
- Threat Intelligence Reports
- Asset Inventory Reports

**Export Formats:**
- PDF Documents
- Excel Spreadsheets
- CSV Data
- JSON Format

### 7. **Audit Log** 📝
- Complete activity tracking
- User action logging
- Resource modifications
- Security events
- Failed login attempts
- Data export monitoring

**15+ Logged Events including:**
- Risk assessments updates
- Asset scans
- User logins
- Configuration changes
- Security incidents

---

## 🔒 Security Features (For Evaluators)

### ✅ Authentication & Authorization
- **JWT Token Management**: Tokens stored securely in localStorage
- **Session Timeout**: 24-hour token expiration
- **Role-Based Access Control**: Admin, Analyst, Viewer, Auditor roles
- **Secure Password Handling**: Password masking with show/hide toggle
- **Remember Me Functionality**: Persistent sessions
- **Logout Mechanism**: Clean session termination

### ✅ Data Management
- **LocalStorage Integration**: User data persistence
- **Mock API Simulation**: Realistic API call delays (800ms)
- **Data Validation**: Type-safe TypeScript interfaces
- **Comprehensive Data Models**: 10+ TypeScript types defined

### ✅ ISO 27001 Compliance Features
- Asset classification (Confidentiality, Integrity, Availability)
- Risk assessment methodology (ISO 27005)
- Audit trail logging
- Compliance control tracking
- Incident response tracking

---

## 🎬 Demo Walkthrough Script

### Step 1: Login (2 minutes)
1. Open application
2. Show professional login interface
3. Click "Admin" demo credentials button
4. **Open DevTools Console** - Show authentication logs
5. Login successfully

### Step 2: Dashboard Tour (3 minutes)
1. Point out key metrics at top
2. Show threat intelligence feed (real-time threats)
3. Highlight asset risk overview
4. Demonstrate active risk assessments section

### Step 3: Asset Management (3 minutes)
1. Navigate to "Assets" tab
2. Show 10+ assets in grid view
3. Use search functionality
4. Apply filters (Type, Criticality)
5. Click on an asset to show details

### Step 4: Threat Intelligence (2 minutes)
1. Navigate to "Threat Intelligence" tab
2. Show critical threats (red indicators)
3. Point out threat sources (NIST, CISA)
4. Demonstrate filtering by severity

### Step 5: Risk Assessment (3 minutes)
1. Navigate to "Risk Assessment" tab
2. Show risk distribution (Total, High Risk, In Progress, Resolved)
3. Filter by status tabs
4. Open a detailed risk card
5. Show likelihood/impact visualization

### Step 6: Audit Log (2 minutes)
1. Navigate to "Audit Log" tab
2. Show comprehensive activity table
3. Point out different event types
4. Show filtering capabilities
5. Mention export functionality

### Step 7: User Features (1 minute)
1. Click on user profile (top right)
2. Show user details dropdown
3. Demonstrate logout functionality
4. Show secure session indicator

---

## 💾 Data Storage Architecture

### LocalStorage Keys Used:
```javascript
optima_user       // User profile data (JSON)
optima_token      // JWT authentication token
optima_login_time // Login timestamp
```

### Browser Console Commands for Demo:
```javascript
// View stored user data
JSON.parse(localStorage.getItem('optima_user'))

// View JWT token
localStorage.getItem('optima_token')

// View all Optima data
Object.keys(localStorage).filter(k => k.startsWith('optima_'))
```

---

## 📊 Mock Data Statistics

- **Assets:** 10 items (Servers, Databases, Applications, Networks, Endpoints)
- **Threats:** 8 active threats (Critical to Low severity)
- **Risk Assessments:** 5 detailed risk scenarios
- **Audit Logs:** 15+ logged events
- **Compliance Controls:** 2+ ISO 27001 controls

---

## 🎨 UI/UX Highlights

- ✅ Modern, professional design with Tailwind CSS
- ✅ Responsive layout (desktop optimized)
- ✅ Intuitive navigation with clear menu structure
- ✅ Color-coded severity indicators
- ✅ Real-time search and filtering
- ✅ Interactive cards and hover effects
- ✅ Loading states and animations
- ✅ Professional login interface
- ✅ User profile management

---

## 🏆 ISO 27001 Compliance Alignment

### Covered Controls:
- **A.8.1** - Asset Management
- **A.9.2** - User Access Management
- **A.12.6** - Technical Vulnerability Management
- **A.16.1** - Information Security Event Management
- **A.18.1** - Compliance with Legal Requirements

### Risk Management (ISO 27005):
- ✅ Risk Identification
- ✅ Risk Analysis (Likelihood × Impact)
- ✅ Risk Evaluation
- ✅ Risk Treatment Options
- ✅ Residual Risk Calculation

---

## 🔧 Technical Stack

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Build Tool:** Vite
- **State Management:** React Context API
- **Data Storage:** LocalStorage (for demo)
- **Type Safety:** Full TypeScript coverage

---

## 🎯 Future Backend Integration (Not in Demo)

The frontend is ready to integrate with:
- REST API endpoints
- PostgreSQL database
- JWT authentication server
- Real-time vulnerability scanners
- External threat intelligence feeds
- Compliance reporting engines

---

## ❓ Troubleshooting

### Application won't start?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Login not working?
- Use exact credentials from above
- Check browser console for authentication logs
- Clear localStorage: `localStorage.clear()`

### Port already in use?
```bash
# Vite will automatically try the next available port
# or specify a different port:
npm run dev -- --port 3000
```

---

## 📞 Demo Support

**For Questions During Evaluation:**
- All credentials are listed above
- Browser console shows authentication details
- All data is mock/demo data (safe to explore)
- Refresh page to reset any changes

---

## ✅ Checklist for Evaluators

- [ ] Login page loads professionally
- [ ] Demo credentials work
- [ ] JWT token visible in console
- [ ] User profile shows in header
- [ ] All 6 navigation tabs accessible
- [ ] Dashboard shows metrics
- [ ] Assets page displays 10+ items
- [ ] Threat intelligence shows 8+ threats
- [ ] Risk assessments visible (5 items)
- [ ] Audit log shows 15+ events
- [ ] Reports page accessible
- [ ] Search/filter functionality works
- [ ] Logout functionality works
- [ ] Can login again after logout

---

**✨ System Status: Fully Functional Demo**
**🔒 Security: Authenticated Session Management**
**📊 Data: Comprehensive Mock Dataset**
**🎯 ISO 27001: Compliant Risk Assessment**

*This is a demonstration platform with simulated authentication and mock data for evaluation purposes.*

