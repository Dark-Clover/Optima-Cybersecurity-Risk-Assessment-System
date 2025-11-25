import React from 'react';
import { Shield, AlertTriangle, Target, Activity, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import StatCard from '../common/StatCard';
import { mockAssets, mockThreats, mockRiskAssessments } from '../../data/mockData';

const Dashboard: React.FC = () => {
  const criticalAssets = mockAssets.filter(asset => asset.criticality === 'critical').length;
  const vulnerableAssets = mockAssets.filter(asset => asset.status === 'vulnerable' || asset.status === 'at_risk').length;
  const activeMitigations = mockRiskAssessments.filter(risk => risk.status === 'mitigating').length;
  const avgRiskScore = (mockAssets.reduce((sum, asset) => sum + asset.riskScore, 0) / mockAssets.length).toFixed(1);

  const recentThreats = mockThreats.slice(0, 3);
  const recentAssets = mockAssets.slice(0, 4);

  const getRiskColor = (score: number) => {
    if (score >= 8) return 'text-red-600 bg-red-50';
    if (score >= 6) return 'text-amber-600 bg-amber-50';
    if (score >= 4) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'secure': return 'text-green-600 bg-green-100';
      case 'vulnerable': return 'text-red-600 bg-red-100';
      case 'at_risk': return 'text-amber-600 bg-amber-100';
      case 'compromised': return 'text-red-700 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Security Dashboard
          </h1>
          <p className="mt-3 text-gray-600 text-lg">Real-time cybersecurity risk assessment and threat monitoring</p>
          <div className="mt-4 flex items-center space-x-4">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              System Healthy
            </span>
            <span className="text-sm text-gray-500">Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Critical Assets"
          value={criticalAssets}
          change="+2 this week"
          changeType="increase"
          icon={Shield}
          color="blue"
        />
        <StatCard
          title="Vulnerable Assets"
          value={vulnerableAssets}
          change="-1 since yesterday"
          changeType="decrease"
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Active Mitigations"
          value={activeMitigations}
          change="On track"
          changeType="neutral"
          icon={Target}
          color="green"
        />
        <StatCard
          title="Avg Risk Score"
          value={avgRiskScore}
          change="0.3 decrease"
          changeType="decrease"
          icon={TrendingUp}
          color="yellow"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Threat Intelligence */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="p-6 bg-gradient-to-r from-red-50 to-orange-50 border-b border-red-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-500 rounded-lg">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Latest Threat Intelligence</h2>
              </div>
              <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
                {recentThreats.length} Active
              </span>
            </div>
          </div>
          <div className="p-6 space-y-4 max-h-[600px] overflow-y-auto">
            {recentThreats.map((threat) => (
              <div key={threat.id} className="border-l-4 border-red-500 pl-4 pr-4 py-4 hover:bg-red-50/50 transition-all duration-200 rounded-r-lg group cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <h3 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors">{threat.title}</h3>
                    </div>
                    <p className="text-sm text-gray-700 mb-3 leading-relaxed">{threat.description}</p>
                    <div className="flex items-center flex-wrap gap-3 text-xs">
                      <span className="inline-flex items-center px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                        📡 {threat.source}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full">
                        📅 {new Date(threat.timestamp).toLocaleDateString()}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 bg-orange-100 text-orange-700 rounded-full font-medium">
                        🎯 {threat.affectedAssets} assets
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap ml-3 ${getSeverityColor(threat.severity)} shadow-sm`}>
                    {threat.severity.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Asset Status Overview */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-500 rounded-lg">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Asset Risk Overview</h2>
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                {recentAssets.length} Assets
              </span>
            </div>
          </div>
          <div className="p-6 max-h-[600px] overflow-y-auto">
            <div className="space-y-4">
              {recentAssets.map((asset) => (
                <div key={asset.id} className="flex items-center justify-between p-5 rounded-xl border-2 border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all duration-200 group cursor-pointer">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getStatusColor(asset.status)} shadow-sm`}>
                      <Shield className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{asset.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">{asset.category}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full uppercase">{asset.type}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-bold shadow-sm ${getRiskColor(asset.riskScore)}`}>
                      {asset.riskScore}/10
                    </div>
                    <p className="text-xs text-gray-500 mt-2 font-medium">
                      {asset.vulnerabilities > 0 ? `⚠️ ${asset.vulnerabilities} vulns` : '✓ Secure'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Risk Assessment Status */}
      <div className="mt-8 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Clock className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Active Risk Assessments</h2>
            </div>
            <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
              {mockRiskAssessments.length} Total
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockRiskAssessments.map((risk) => {
              const asset = mockAssets.find(a => a.id === risk.assetId);
              return (
                <div key={risk.id} className="border-2 border-gray-100 rounded-xl p-6 hover:shadow-xl hover:border-amber-200 transition-all duration-300 bg-gradient-to-br from-white to-gray-50 group cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 group-hover:text-amber-600 transition-colors mb-2">{risk.threat}</h3>
                      <div className="flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-blue-500" />
                        <p className="text-sm text-gray-700 font-medium">{asset?.name}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1.5 text-xs font-bold rounded-lg whitespace-nowrap shadow-sm ${
                      risk.status === 'mitigating' ? 'bg-blue-500 text-white' : 
                      risk.status === 'resolved' ? 'bg-green-500 text-white' :
                      'bg-yellow-500 text-white'
                    }`}>
                      {risk.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="bg-white rounded-lg p-3 shadow-sm">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Risk Score</span>
                        <span className={`font-bold text-lg ${getRiskColor(risk.riskScore).split(' ')[0]}`}>
                          {risk.riskScore}/10
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            risk.riskScore >= 8 ? 'bg-red-500' :
                            risk.riskScore >= 6 ? 'bg-amber-500' :
                            risk.riskScore >= 4 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${risk.riskScore * 10}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-blue-50 rounded-lg p-3">
                        <div className="text-xs text-blue-700 font-semibold mb-1">Likelihood</div>
                        <div className="text-lg font-bold text-blue-900">{risk.likelihood}/10</div>
                      </div>
                      <div className="bg-red-50 rounded-lg p-3">
                        <div className="text-xs text-red-700 font-semibold mb-1">Impact</div>
                        <div className="text-lg font-bold text-red-900">{risk.impact}/10</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r">
                    <div className="text-xs font-semibold text-amber-800 mb-1">Mitigation Strategy</div>
                    <p className="text-sm text-gray-700 leading-relaxed">{risk.mitigationStrategy}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow">
                        {risk.assignedTo.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{risk.assignedTo}</span>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full font-medium">
                      📅 {risk.dueDate}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Dashboard;