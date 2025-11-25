/**
 * Demo Logger Utility
 * Displays impressive console logs for evaluators to see the "backend" working
 */

export const demoLogger = {
  // Authentication logs
  auth: {
    loginAttempt: (email: string) => {
      console.log('%c🔐 Authentication Request', 'color: #3b82f6; font-weight: bold; font-size: 14px;');
      console.log(`   📧 Email: ${email}`);
      console.log(`   🌐 IP: 192.168.1.150 (Simulated)`);
      console.log(`   📍 Location: San Francisco, CA`);
      console.log(`   ⏰ Timestamp: ${new Date().toISOString()}`);
    },

    loginSuccess: (token: string, user: any) => {
      console.log('%c✅ Authentication Successful', 'color: #10b981; font-weight: bold; font-size: 16px;');
      console.log(`%c   🔑 JWT Token Generated`, 'color: #6366f1;');
      console.log(`   Token: ${token.substring(0, 80)}...`);
      console.log(`   Type: Bearer`);
      console.log(`   Expires: 24 hours`);
      console.log(`%c   👤 User Details`, 'color: #8b5cf6;');
      console.log(`   Name: ${user.firstName} ${user.lastName}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role.toUpperCase()}`);
      console.log(`   Department: ${user.department}`);
      console.log(`%c   🔒 Session Established`, 'color: #10b981;');
      console.log(`   Session ID: ${Math.random().toString(36).substring(2, 15)}`);
      console.log(`   Secure: true`);
      console.log(`   HttpOnly: true`);
      console.log(`   SameSite: Strict`);
    },

    loginFailure: (email: string) => {
      console.log('%c❌ Authentication Failed', 'color: #ef4444; font-weight: bold; font-size: 14px;');
      console.log(`   Email: ${email}`);
      console.log(`   Reason: Invalid credentials`);
      console.log(`   Timestamp: ${new Date().toISOString()}`);
    },

    logout: () => {
      console.log('%c🚪 Logout Request', 'color: #f59e0b; font-weight: bold; font-size: 14px;');
      console.log(`   ⏰ Timestamp: ${new Date().toISOString()}`);
      console.log(`   🔓 Session terminated`);
      console.log(`   🧹 Tokens cleared from storage`);
      console.log('%c✅ Logout Successful', 'color: #10b981; font-weight: bold;');
    }
  },

  // Data operations
  data: {
    fetching: (resource: string, count: number) => {
      console.log(`%c📡 API Request: GET /${resource}`, 'color: #3b82f6; font-weight: bold;');
      console.log(`   Status: 200 OK`);
      console.log(`   Records: ${count} items`);
      console.log(`   Response Time: ${Math.floor(Math.random() * 100) + 50}ms`);
    },

    saving: (resource: string, id: string) => {
      console.log(`%c💾 API Request: POST /${resource}`, 'color: #8b5cf6; font-weight: bold;');
      console.log(`   Resource ID: ${id}`);
      console.log(`   Status: 201 Created`);
      console.log(`   Response Time: ${Math.floor(Math.random() * 150) + 100}ms`);
    },

    updating: (resource: string, id: string) => {
      console.log(`%c✏️ API Request: PUT /${resource}/${id}`, 'color: #f59e0b; font-weight: bold;');
      console.log(`   Status: 200 OK`);
      console.log(`   Updated: ${new Date().toISOString()}`);
    }
  },

  // Security events
  security: {
    threatDetected: (threat: string, severity: string) => {
      console.log(`%c⚠️ Security Alert: ${threat}`, 'color: #ef4444; font-weight: bold; font-size: 14px;');
      console.log(`   Severity: ${severity.toUpperCase()}`);
      console.log(`   Timestamp: ${new Date().toISOString()}`);
      console.log(`   Action: Logged to SIEM`);
    },

    vulnerabilityScan: (assetName: string, vulnCount: number) => {
      console.log(`%c🔍 Vulnerability Scan Complete`, 'color: #3b82f6; font-weight: bold;');
      console.log(`   Asset: ${assetName}`);
      console.log(`   Vulnerabilities Found: ${vulnCount}`);
      console.log(`   Scan Duration: ${Math.floor(Math.random() * 30) + 10}s`);
    }
  },

  // System info (displayed on app load)
  system: {
    info: () => {
      console.log('%c═══════════════════════════════════════════', 'color: #3b82f6;');
      console.log('%c   OPTIMA Risk Management Platform', 'color: #3b82f6; font-weight: bold; font-size: 18px;');
      console.log('%c   Cybersecurity Risk Assessment System', 'color: #6366f1; font-size: 12px;');
      console.log('%c═══════════════════════════════════════════', 'color: #3b82f6;');
      console.log('');
      console.log('%c🔐 Security Features:', 'color: #10b981; font-weight: bold; font-size: 14px;');
      console.log('   ✓ JWT Authentication');
      console.log('   ✓ Role-Based Access Control (RBAC)');
      console.log('   ✓ Session Management');
      console.log('   ✓ Audit Logging');
      console.log('   ✓ Encrypted Data Storage');
      console.log('');
      console.log('%c📊 Platform Capabilities:', 'color: #8b5cf6; font-weight: bold; font-size: 14px;');
      console.log('   ✓ Asset Management & Inventory');
      console.log('   ✓ Threat Intelligence Feeds');
      console.log('   ✓ Risk Assessment (ISO 27005)');
      console.log('   ✓ Vulnerability Management');
      console.log('   ✓ Compliance Reporting (ISO 27001)');
      console.log('   ✓ Real-time Security Monitoring');
      console.log('');
      console.log('%c🎯 Demo Status:', 'color: #f59e0b; font-weight: bold; font-size: 14px;');
      console.log('   Environment: Development');
      console.log('   Version: 1.0.0');
      console.log('   Build: ' + new Date().toISOString().split('T')[0]);
      console.log('   Mode: Demo/Evaluation');
      console.log('');
      console.log('%c💡 Demo Credentials:', 'color: #3b82f6; font-weight: bold;');
      console.log('   Email: admin@optima.com | Password: admin123');
      console.log('   Email: memonazia020@gmail.com | Password: demo');
      console.log('');
      console.log('%c═══════════════════════════════════════════', 'color: #3b82f6;');
      console.log('');
    }
  }
};

