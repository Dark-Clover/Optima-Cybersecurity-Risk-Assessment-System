import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
import Header from './components/common/Header';
import Dashboard from './components/views/Dashboard';
import AssetManagement from './components/views/AssetManagement';
import ThreatIntelligenceView from './components/views/ThreatIntelligence';
import RiskAssessmentView from './components/views/RiskAssessment';
import Reports from './components/views/Reports';
import AuditLogView from './components/views/AuditLog';

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'assets':
        return <AssetManagement />;
      case 'threats':
        return <ThreatIntelligenceView />;
      case 'risks':
        return <RiskAssessmentView />;
      case 'reports':
        return <Reports />;
      case 'audit':
        return <AuditLogView />;
      default:
        return <Dashboard />;
    }
  };

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Optima Platform...</p>
        </div>
      </div>
    );
  }

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <Login />;
  }

  // Show main app if authenticated
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      {renderCurrentView()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;