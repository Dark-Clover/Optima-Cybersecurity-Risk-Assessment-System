import React, { useState } from 'react';
import { FileText, Download, Calendar, TrendingUp, BarChart3, PieChart, Target, Shield } from 'lucide-react';
import { mockAssets, mockThreats, mockRiskAssessments } from '../../data/mockData';

const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');

  const reportTypes = [
    {
      id: 'overview',
      title: 'Executive Summary',
      description: 'High-level security posture overview',
      icon: BarChart3,
      frequency: 'Weekly'
    },
    {
      id: 'risk',
      title: 'Risk Assessment Report',
      description: 'Detailed risk analysis and trends',
      icon: Target,
      frequency: 'Monthly'
    },
    {
      id: 'compliance',
      title: 'Compliance Report',
      description: 'ISO 27005 & NIST framework alignment',
      icon: Shield,
      frequency: 'Quarterly'
    },
    {
      id: 'threat',
      title: 'Threat Intelligence',
      description: 'Latest threats and indicators',
      icon: TrendingUp,
      frequency: 'Daily'
    },
    {
      id: 'asset',
      title: 'Asset Inventory',
      description: 'Complete asset status and vulnerabilities',
      icon: PieChart,
      frequency: 'Monthly'
    }
  ];

  const generateMetrics = () => {
    const totalAssets = mockAssets.length;
    const criticalAssets = mockAssets.filter(a => a.criticality === 'critical').length;
    const vulnerableAssets = mockAssets.filter(a => a.status === 'vulnerable' || a.status === 'at_risk').length;
    const avgRiskScore = (mockAssets.reduce((sum, asset) => sum + asset.riskScore, 0) / totalAssets).toFixed(1);
    const criticalThreats = mockThreats.filter(t => t.severity === 'critical').length;
    const activeAssessments = mockRiskAssessments.filter(r => r.status === 'mitigating' || r.status === 'analyzing').length;

    return {
      totalAssets,
      criticalAssets,
      vulnerableAssets,
      avgRiskScore: parseFloat(avgRiskScore),
      criticalThreats,
      activeAssessments
    };
  };

  const metrics = generateMetrics();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Security Reports</h1>
        <p className="mt-2 text-gray-600">Generate comprehensive security and compliance reports</p>
      </div>

      {/* Report Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {reportTypes.map((report) => {
          const IconComponent = report.icon;
          return (
            <div
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`bg-white rounded-lg shadow-sm border-2 cursor-pointer hover:shadow-md transition-all ${
                selectedReport === report.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    selectedReport === report.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                    {report.frequency}
                  </span>
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${
                  selectedReport === report.id ? 'text-blue-900' : 'text-gray-900'
                }`}>
                  {report.title}
                </h3>
                <p className="text-sm text-gray-600">{report.description}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Configuration */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Report Configuration</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="pdf">PDF Document</option>
                <option value="excel">Excel Spreadsheet</option>
                <option value="csv">CSV Export</option>
                <option value="json">JSON Data</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Recipients</label>
              <input
                type="email"
                placeholder="email@company.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Report Preview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              {reportTypes.find(r => r.id === selectedReport)?.title} Preview
            </h2>
            <div className="flex space-x-3">
              <button className="bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Schedule</span>
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Generate Report</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Executive Summary */}
          {selectedReport === 'overview' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Posture Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-red-800 font-medium">Critical Issues</span>
                      <span className="text-2xl font-bold text-red-600">{metrics.criticalThreats}</span>
                    </div>
                    <p className="text-sm text-red-600 mt-1">Require immediate attention</p>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-yellow-800 font-medium">Vulnerable Assets</span>
                      <span className="text-2xl font-bold text-yellow-600">{metrics.vulnerableAssets}</span>
                    </div>
                    <p className="text-sm text-yellow-600 mt-1">Need remediation</p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-800 font-medium">Avg Risk Score</span>
                      <span className="text-2xl font-bold text-blue-600">{metrics.avgRiskScore}</span>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">Organizational risk level</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-3">Key Findings</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {metrics.criticalThreats} critical threats identified requiring immediate response
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {metrics.vulnerableAssets} assets showing vulnerabilities across the infrastructure
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {metrics.activeAssessments} active risk mitigation processes in progress
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Risk Assessment Report */}
          {selectedReport === 'risk' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-md font-medium text-gray-700 mb-3">Risk Score Distribution</h4>
                    <div className="space-y-3">
                      {[
                        { range: '8.0 - 10.0', label: 'Critical Risk', count: mockAssets.filter(a => a.riskScore >= 8).length, color: 'bg-red-500' },
                        { range: '6.0 - 7.9', label: 'High Risk', count: mockAssets.filter(a => a.riskScore >= 6 && a.riskScore < 8).length, color: 'bg-orange-500' },
                        { range: '4.0 - 5.9', label: 'Medium Risk', count: mockAssets.filter(a => a.riskScore >= 4 && a.riskScore < 6).length, color: 'bg-yellow-500' },
                        { range: '0.0 - 3.9', label: 'Low Risk', count: mockAssets.filter(a => a.riskScore < 4).length, color: 'bg-green-500' }
                      ].map((item) => (
                        <div key={item.range} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded ${item.color}`}></div>
                            <span className="text-sm font-medium text-gray-700">{item.label}</span>
                          </div>
                          <span className="text-sm text-gray-600">{item.count} assets</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-md font-medium text-gray-700 mb-3">Asset Criticality</h4>
                    <div className="space-y-3">
                      {[
                        { level: 'Critical', count: mockAssets.filter(a => a.criticality === 'critical').length, color: 'bg-red-500' },
                        { level: 'High', count: mockAssets.filter(a => a.criticality === 'high').length, color: 'bg-orange-500' },
                        { level: 'Medium', count: mockAssets.filter(a => a.criticality === 'medium').length, color: 'bg-yellow-500' },
                        { level: 'Low', count: mockAssets.filter(a => a.criticality === 'low').length, color: 'bg-green-500' }
                      ].map((item) => (
                        <div key={item.level} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-4 h-4 rounded ${item.color}`}></div>
                            <span className="text-sm font-medium text-gray-700">{item.level}</span>
                          </div>
                          <span className="text-sm text-gray-600">{item.count} assets</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-3">Recommendations</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Prioritize patching of high-risk assets identified in vulnerability scans</li>
                    <li>• Implement additional monitoring for critical infrastructure components</li>
                    <li>• Review and update incident response procedures based on current threat landscape</li>
                    <li>• Conduct security awareness training focusing on identified social engineering threats</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Other report types */}
          {selectedReport !== 'overview' && selectedReport !== 'risk' && (
            <div className="text-center py-12">
              <FileText className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-semibold text-gray-900">Report Preview</h3>
              <p className="mt-1 text-sm text-gray-500">
                {reportTypes.find(r => r.id === selectedReport)?.description}
              </p>
              <p className="mt-2 text-xs text-gray-400">
                Configure settings above and click "Generate Report" to create the full document
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;