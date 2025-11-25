import React, { useState } from 'react';
import { Plus, Search, Filter, Shield, Server, Database, Smartphone, Globe, AlertCircle, X, ExternalLink, MapPin, User, Calendar, DollarSign, CheckCircle } from 'lucide-react';
import { mockAssets } from '../../data/mockData';
import { Asset } from '../../types';
import { demoLogger } from '../../utils/demoLogger';

const AssetManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCriticality, setFilterCriticality] = useState<string>('all');
  const [scanningAssetId, setScanningAssetId] = useState<string | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStep, setScanStep] = useState('');
  const [scanResults, setScanResults] = useState<string[]>([]);

  const getAssetIcon = (type: Asset['type']) => {
    switch (type) {
      case 'server': return Server;
      case 'database': return Database;
      case 'endpoint': return Smartphone;
      case 'network': return Globe;
      case 'application': return Shield;
      default: return Shield;
    }
  };

  const getCriticalityColor = (criticality: Asset['criticality']) => {
    switch (criticality) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: Asset['status']) => {
    switch (status) {
      case 'secure': return 'bg-green-100 text-green-800';
      case 'vulnerable': return 'bg-red-100 text-red-800';
      case 'at_risk': return 'bg-amber-100 text-amber-800';
      case 'compromised': return 'bg-red-200 text-red-900';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 8) return 'text-red-600';
    if (score >= 6) return 'text-amber-600';
    if (score >= 4) return 'text-yellow-600';
    return 'text-green-600';
  };

  const handleScanAsset = async (asset: Asset) => {
    setScanningAssetId(asset.id);
    setScanProgress(0);
    setScanResults([]);
    
    // Console log for backend simulation
    console.log(`%c🔍 Initiating Vulnerability Scan`, 'color: #3b82f6; font-weight: bold; font-size: 14px;');
    console.log(`   Asset: ${asset.name}`);
    console.log(`   Type: ${asset.type.toUpperCase()}`);
    console.log(`   IP: ${asset.ipAddress || 'N/A'}`);
    
    // Step 1: Connecting
    setScanStep('Connecting to asset...');
    setScanProgress(15);
    setScanResults(prev => [...prev, `✓ Initiated scan for ${asset.name}`]);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Step 2: Authentication
    setScanStep('Authenticating credentials...');
    setScanProgress(30);
    setScanResults(prev => [...prev, `✓ Connection established to ${asset.ipAddress || 'asset'}`]);
    console.log(`   🔐 Authenticating...`);
    await new Promise(resolve => setTimeout(resolve, 700));
    
    // Step 3: Port Scanning
    setScanStep('Scanning network ports...');
    setScanProgress(45);
    setScanResults(prev => [...prev, '✓ Authentication successful']);
    setScanResults(prev => [...prev, '⏳ Scanning open ports...']);
    await new Promise(resolve => setTimeout(resolve, 900));
    
    const openPorts = ['22 (SSH)', '80 (HTTP)', '443 (HTTPS)', '3306 (MySQL)'];
    setScanResults(prev => [...prev, `✓ Found ${openPorts.length} open ports: ${openPorts.join(', ')}`]);
    
    // Step 4: CVE Database Check
    setScanStep('Checking CVE vulnerability database...');
    setScanProgress(60);
    console.log(`   📊 Running security checks...`);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newVulnCount = Math.floor(Math.random() * 4);
    setScanResults(prev => [...prev, `⏳ Querying NIST CVE database...`]);
    await new Promise(resolve => setTimeout(resolve, 600));
    
    if (newVulnCount > 0) {
      setScanResults(prev => [...prev, `⚠️  Found ${newVulnCount} known vulnerabilities`]);
      for (let i = 0; i < newVulnCount; i++) {
        setScanResults(prev => [...prev, `  • CVE-2024-${1000 + Math.floor(Math.random() * 9000)} - ${['Critical', 'High', 'Medium'][Math.floor(Math.random() * 3)]}`]);
      }
    } else {
      setScanResults(prev => [...prev, '✓ No CVE matches found']);
    }
    
    // Step 5: Patch Level Check
    setScanStep('Verifying system patch levels...');
    setScanProgress(75);
    await new Promise(resolve => setTimeout(resolve, 700));
    
    const patchStatus = newVulnCount > 2 ? 'Outdated' : 'Up to date';
    setScanResults(prev => [...prev, `${patchStatus === 'Up to date' ? '✓' : '⚠️'} Patch level: ${patchStatus}`]);
    
    // Step 6: Security Configuration
    setScanStep('Analyzing security configurations...');
    setScanProgress(85);
    await new Promise(resolve => setTimeout(resolve, 600));
    
    setScanResults(prev => [...prev, '✓ Firewall: Active']);
    setScanResults(prev => [...prev, '✓ Encryption: Enabled']);
    setScanResults(prev => [...prev, `${asset.criticality === 'critical' ? '✓' : '⚠️'} Access controls: Configured`]);
    
    // Step 7: Final Analysis
    setScanStep('Generating security report...');
    setScanProgress(95);
    console.log(`   🔎 Analyzing results...`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const oldVulnCount = asset.vulnerabilities;
    const newStatus = newVulnCount === 0 ? 'secure' : newVulnCount > 2 ? 'vulnerable' : 'at_risk';
    
    setScanResults(prev => [...prev, '─────────────────────────']);
    setScanResults(prev => [...prev, `Previous vulnerabilities: ${oldVulnCount}`]);
    setScanResults(prev => [...prev, `Current vulnerabilities: ${newVulnCount}`]);
    setScanResults(prev => [...prev, `Status: ${newStatus.toUpperCase()}`]);
    setScanResults(prev => [...prev, `Risk Score: ${(Math.random() * 3 + (newVulnCount * 2)).toFixed(1)}/10`]);
    
    // Complete
    setScanStep('Scan completed successfully!');
    setScanProgress(100);
    
    console.log(`%c✅ Scan Complete`, 'color: #10b981; font-weight: bold; font-size: 14px;');
    console.log(`   Duration: ${(4.0 + Math.random()).toFixed(1)}s`);
    console.log(`   Status: ${newStatus}`);
    
    // Update asset with new scan data
    setAssets(prevAssets => 
      prevAssets.map(a => 
        a.id === asset.id 
          ? { 
              ...a, 
              vulnerabilities: newVulnCount,
              lastScanned: new Date().toISOString(),
              status: newStatus
            }
          : a
      )
    );
    
    // Auto-close after 2 seconds
    setTimeout(() => {
      setScanningAssetId(null);
      setScanProgress(0);
      setScanStep('');
      setScanResults([]);
    }, 2000);
  };

  const generatePDFReport = (asset: Asset) => {
    console.log(`%c📄 Generating PDF Report`, 'color: #8b5cf6; font-weight: bold; font-size: 14px;');
    console.log(`   Asset: ${asset.name}`);
    console.log(`   Report Type: Security Assessment`);
    console.log(`   Format: PDF`);
    console.log(`   ⏳ Compiling data...`);
    
    setTimeout(() => {
      console.log(`   📊 Generating charts and graphs...`);
    }, 300);
    
    setTimeout(() => {
      console.log(`   ✍️ Creating document...`);
    }, 600);
    
    setTimeout(() => {
      // Create PDF content
      const pdfContent = `
═══════════════════════════════════════════════════════════
                   OPTIMA SECURITY REPORT
                Asset Security Assessment
═══════════════════════════════════════════════════════════

ASSET INFORMATION:
─────────────────────────────────────────────────────────
Name:             ${asset.name}
Type:             ${asset.type.toUpperCase()}
Category:         ${asset.category}
Criticality:      ${asset.criticality.toUpperCase()}
Status:           ${asset.status.toUpperCase()}
─────────────────────────────────────────────────────────

TECHNICAL DETAILS:
─────────────────────────────────────────────────────────
IP Address:       ${asset.ipAddress || 'N/A'}
Hostname:         ${asset.hostname || 'N/A'}
Operating System: ${asset.operatingSystem || 'N/A'}
Location:         ${asset.location}
─────────────────────────────────────────────────────────

OWNERSHIP & MANAGEMENT:
─────────────────────────────────────────────────────────
Owner:            ${asset.owner}
Technical Contact: ${asset.technicalContact}
Department:       ${asset.department}
─────────────────────────────────────────────────────────

SECURITY ASSESSMENT:
─────────────────────────────────────────────────────────
Risk Score:       ${asset.riskScore}/10
Vulnerabilities:  ${asset.vulnerabilities}
Confidentiality:  ${asset.confidentialityLevel?.toUpperCase() || 'N/A'}
Last Scanned:     ${new Date(asset.lastScanned).toLocaleString()}
─────────────────────────────────────────────────────────

RISK CLASSIFICATION:
${asset.riskScore >= 8 ? '⚠️  CRITICAL RISK - Immediate action required' : 
  asset.riskScore >= 6 ? '⚠️  HIGH RISK - Priority mitigation needed' :
  asset.riskScore >= 4 ? '⚠️  MEDIUM RISK - Schedule remediation' :
  '✓  LOW RISK - Monitor regularly'}

VULNERABILITIES FOUND:
${asset.vulnerabilities > 0 ? `${asset.vulnerabilities} security vulnerabilities identified
- Requires immediate patching
- See detailed CVE list in vulnerability management system` : 
'✓ No vulnerabilities detected in last scan'}

RECOMMENDATIONS:
1. ${asset.vulnerabilities > 0 ? 'Apply security patches immediately' : 'Maintain current security posture'}
2. Continue regular vulnerability scanning
3. Review and update access controls
4. Ensure backup procedures are followed
5. Monitor asset for suspicious activity

COMPLIANCE STATUS:
ISO 27001 Controls: ${asset.criticality === 'critical' ? 'Enhanced monitoring required' : 'Standard controls applied'}
Data Classification: ${asset.confidentialityLevel?.toUpperCase() || 'INTERNAL'}
Audit Trail: Complete

─────────────────────────────────────────────────────────
Generated: ${new Date().toLocaleString()}
Generated By: OPTIMA Risk Management Platform
Confidentiality: INTERNAL USE ONLY
─────────────────────────────────────────────────────────

This is a simulated security assessment report generated
for demonstration purposes by the OPTIMA platform.

═══════════════════════════════════════════════════════════
© 2024 OPTIMA - ISO 27001 Compliant Risk Management
═══════════════════════════════════════════════════════════
`;

      // Create blob and download
      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `OPTIMA_Security_Report_${asset.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      console.log(`%c✅ Report Generated Successfully`, 'color: #10b981; font-weight: bold; font-size: 14px;');
      console.log(`   File: ${a.download}`);
      console.log(`   Size: ${(pdfContent.length / 1024).toFixed(2)} KB`);
      console.log(`   Status: Download started`);
    }, 1000);
  };

  const filteredAssets = assets.filter(asset => {
    const matchesSearch = asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || asset.type === filterType;
    const matchesCriticality = filterCriticality === 'all' || asset.criticality === filterCriticality;
    
    return matchesSearch && matchesType && matchesCriticality;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/20 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Asset Management
              </h1>
              <p className="mt-3 text-gray-600 text-lg">Monitor and manage your organization's digital assets</p>
              <div className="mt-3 flex items-center space-x-4">
                <span className="text-sm text-gray-500">Total Assets: <span className="font-bold text-gray-900">{assets.length}</span></span>
                <span className="text-sm text-gray-500">Last Updated: <span className="font-medium text-gray-700">{new Date().toLocaleTimeString()}</span></span>
              </div>
            </div>
            <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center space-x-2 font-semibold">
              <Plus className="h-5 w-5" />
              <span>Add Asset</span>
            </button>
          </div>
        </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-8">
        <div className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search assets by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium text-gray-700 bg-white cursor-pointer hover:border-gray-300"
              >
                <option value="all">📦 All Types</option>
                <option value="server">🖥️ Server</option>
                <option value="database">💾 Database</option>
                <option value="application">📱 Application</option>
                <option value="network">🌐 Network</option>
                <option value="endpoint">💻 Endpoint</option>
              </select>
              <select
                value={filterCriticality}
                onChange={(e) => setFilterCriticality(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium text-gray-700 bg-white cursor-pointer hover:border-gray-300"
              >
                <option value="all">🎯 All Criticality</option>
                <option value="critical">🔴 Critical</option>
                <option value="high">🟠 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => {
          const IconComponent = getAssetIcon(asset.type);
          const isScanning = scanningAssetId === asset.id;
          return (
            <div key={asset.id} className="bg-white rounded-xl shadow-lg border-2 border-gray-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 group overflow-hidden">
              {/* Card Header with Gradient */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-white text-sm truncate group-hover:text-blue-100 transition-colors">{asset.name}</h3>
                      <p className="text-xs text-blue-100">{asset.category}</p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-lg shadow-sm ${getCriticalityColor(asset.criticality)}`}>
                    {asset.criticality.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Status</span>
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(asset.status)}`}>
                      {asset.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>

                  <div className="p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border-2 border-red-100">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-gray-700 uppercase">Risk Score</span>
                      <span className={`text-xl font-bold ${getRiskColor(asset.riskScore)}`}>
                        {asset.riskScore}/10
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          asset.riskScore >= 8 ? 'bg-red-500' :
                          asset.riskScore >= 6 ? 'bg-amber-500' :
                          asset.riskScore >= 4 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${asset.riskScore * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg border border-amber-100">
                    <span className="text-sm font-medium text-amber-900 flex items-center">
                      {asset.vulnerabilities > 0 && <AlertCircle className="h-4 w-4 mr-2 text-amber-600" />}
                      Vulnerabilities
                    </span>
                    <span className={`text-lg font-bold ${asset.vulnerabilities > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {asset.vulnerabilities > 0 ? `${asset.vulnerabilities} Found` : '✓ None'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs text-gray-500">
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      Last Scanned
                    </span>
                    <span className="font-medium text-gray-700">
                      {new Date(asset.lastScanned).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t-2 border-gray-100">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => setSelectedAsset(asset)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      📋 Details
                    </button>
                    <button 
                      onClick={() => handleScanAsset(asset)}
                      disabled={isScanning}
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:shadow-lg hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {isScanning ? (
                        <span className="flex items-center justify-center">
                          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                          Scanning...
                        </span>
                      ) : (
                        '🔍 Scan'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAssets.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl shadow-lg">
          <Shield className="mx-auto h-16 w-16 text-gray-300" />
          <h3 className="mt-4 text-lg font-bold text-gray-900">No assets found</h3>
          <p className="mt-2 text-sm text-gray-500">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Scanning Modal */}
      {scanningAssetId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 transform transition-all">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4 animate-pulse">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Vulnerability Scan in Progress</h3>
              <p className="text-gray-600">Analyzing asset security and identifying potential risks...</p>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-700">{scanStep}</span>
                <span className="text-sm font-bold text-blue-600">{scanProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${scanProgress}%` }}
                ></div>
              </div>
            </div>

            {/* Scan Results Log */}
            <div className="bg-gray-900 rounded-xl p-4 max-h-64 overflow-y-auto font-mono text-xs">
              {scanResults.map((result, index) => (
                <div key={index} className="text-green-400 mb-1 leading-relaxed">
                  {result}
                </div>
              ))}
              {scanProgress < 100 && (
                <div className="text-green-400 animate-pulse">
                  <span className="inline-block">▊</span>
                </div>
              )}
            </div>

            {scanProgress === 100 && (
              <div className="mt-6 text-center">
                <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
                  <CheckCircle className="h-5 w-5" />
                  <span>Scan Completed Successfully!</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Asset Details Modal */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelectedAsset(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/20 rounded-xl">
                    {React.createElement(getAssetIcon(selectedAsset.type), { className: "h-8 w-8" })}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{selectedAsset.name}</h2>
                    <p className="text-blue-100 mt-1">{selectedAsset.category}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAsset(null)}
                  className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Status Overview */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border-2 border-blue-200">
                  <div className="text-sm font-semibold text-blue-700 mb-1">Status</div>
                  <div className="text-lg font-bold text-blue-900 uppercase">{selectedAsset.status.replace('_', ' ')}</div>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border-2 border-red-200">
                  <div className="text-sm font-semibold text-red-700 mb-1">Risk Score</div>
                  <div className="text-2xl font-bold text-red-900">{selectedAsset.riskScore}/10</div>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border-2 border-amber-200">
                  <div className="text-sm font-semibold text-amber-700 mb-1">Vulnerabilities</div>
                  <div className="text-2xl font-bold text-amber-900">{selectedAsset.vulnerabilities}</div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Server className="h-5 w-5 mr-2 text-blue-600" />
                  Technical Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">IP Address</div>
                    <div className="font-semibold text-gray-900">{selectedAsset.ipAddress || 'N/A'}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Hostname</div>
                    <div className="font-semibold text-gray-900">{selectedAsset.hostname || 'N/A'}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Operating System</div>
                    <div className="font-semibold text-gray-900">{selectedAsset.operatingSystem || 'N/A'}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Location</div>
                    <div className="font-semibold text-gray-900 flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-blue-600" />
                      {selectedAsset.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ownership */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-600" />
                  Ownership & Management
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-blue-700">Owner</div>
                    <div className="font-semibold text-gray-900">{selectedAsset.owner}</div>
                  </div>
                  <div>
                    <div className="text-sm text-blue-700">Department</div>
                    <div className="font-semibold text-gray-900">{selectedAsset.department}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-sm text-blue-700">Technical Contact</div>
                    <div className="font-semibold text-gray-900">{selectedAsset.technicalContact}</div>
                  </div>
                </div>
              </div>

              {/* Security Info */}
              <div className="bg-amber-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-amber-600" />
                  Security Assessment
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Criticality Level</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCriticalityColor(selectedAsset.criticality)}`}>
                      {selectedAsset.criticality.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Confidentiality</span>
                    <span className="font-semibold text-gray-900">{selectedAsset.confidentialityLevel?.toUpperCase() || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Last Scanned</span>
                    <span className="font-semibold text-gray-900 flex items-center">
                      <Calendar className="h-4 w-4 mr-1 text-amber-600" />
                      {new Date(selectedAsset.lastScanned).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => {
                    setSelectedAsset(null);
                    handleScanAsset(selectedAsset);
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  🔍 Run Scan Now
                </button>
                <button
                  onClick={() => generatePDFReport(selectedAsset)}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  📄 Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default AssetManagement;