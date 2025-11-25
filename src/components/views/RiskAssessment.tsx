import React, { useState } from 'react';
import { Plus, Target, AlertTriangle, CheckCircle, Clock, User, Calendar } from 'lucide-react';
import { mockRiskAssessments, mockAssets } from '../../data/mockData';
import { RiskAssessment } from '../../types';

const RiskAssessmentView: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const getStatusColor = (status: RiskAssessment['status']) => {
    switch (status) {
      case 'identified': return 'bg-gray-100 text-gray-800';
      case 'analyzing': return 'bg-yellow-100 text-yellow-800';
      case 'mitigating': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: RiskAssessment['status']) => {
    switch (status) {
      case 'identified': return AlertTriangle;
      case 'analyzing': return Target;
      case 'mitigating': return Clock;
      case 'resolved': return CheckCircle;
      default: return AlertTriangle;
    }
  };

  const getRiskColor = (score: number) => {
    if (score >= 8) return 'text-red-600 bg-red-50 border-red-200';
    if (score >= 6) return 'text-amber-600 bg-amber-50 border-amber-200';
    if (score >= 4) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-green-600 bg-green-50 border-green-200';
  };

  const filteredAssessments = selectedStatus === 'all' 
    ? mockRiskAssessments 
    : mockRiskAssessments.filter(assessment => assessment.status === selectedStatus);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Risk Assessment</h1>
            <p className="mt-2 text-gray-600">Identify, analyze, and mitigate cybersecurity risks</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Assessment</span>
          </button>
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assessments</p>
              <p className="text-2xl font-semibold text-gray-900">{mockRiskAssessments.length}</p>
            </div>
            <Target className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Risk</p>
              <p className="text-2xl font-semibold text-red-600">
                {mockRiskAssessments.filter(r => r.riskScore >= 7).length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-2xl font-semibold text-amber-600">
                {mockRiskAssessments.filter(r => r.status === 'mitigating' || r.status === 'analyzing').length}
              </p>
            </div>
            <Clock className="h-8 w-8 text-amber-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Resolved</p>
              <p className="text-2xl font-semibold text-green-600">
                {mockRiskAssessments.filter(r => r.status === 'resolved').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-8">
        <nav className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {['all', 'identified', 'analyzing', 'mitigating', 'resolved'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                selectedStatus === status
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {status === 'all' ? 'All' : status.replace('_', ' ')}
            </button>
          ))}
        </nav>
      </div>

      {/* Risk Assessment Cards */}
      <div className="space-y-6">
        {filteredAssessments.map((assessment) => {
          const asset = mockAssets.find(a => a.id === assessment.assetId);
          const StatusIcon = getStatusIcon(assessment.status);
          
          return (
            <div key={assessment.id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg border ${getRiskColor(assessment.riskScore)}`}>
                      <StatusIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{assessment.threat}</h3>
                      <p className="text-gray-600">Affecting: {asset?.name}</p>
                      <p className="text-sm text-gray-500">{asset?.category}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(assessment.status)}`}>
                      {assessment.status.replace('_', ' ').toUpperCase()}
                    </span>
                    <div className={`px-3 py-1 rounded-lg border font-semibold ${getRiskColor(assessment.riskScore)}`}>
                      Risk: {assessment.riskScore}/10
                    </div>
                  </div>
                </div>

                {/* Risk Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Likelihood</span>
                      <span className="text-lg font-semibold text-gray-900">{assessment.likelihood}/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${assessment.likelihood * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Impact</span>
                      <span className="text-lg font-semibold text-gray-900">{assessment.impact}/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-600 h-2 rounded-full"
                        style={{ width: `${assessment.impact * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Risk Score</span>
                      <span className={`text-lg font-semibold ${getRiskColor(assessment.riskScore).split(' ')[0]}`}>
                        {assessment.riskScore}/10
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          assessment.riskScore >= 8 ? 'bg-red-600' :
                          assessment.riskScore >= 6 ? 'bg-amber-600' :
                          assessment.riskScore >= 4 ? 'bg-yellow-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${assessment.riskScore * 10}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Mitigation Strategy */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Mitigation Strategy</h4>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{assessment.mitigationStrategy}</p>
                </div>

                {/* Assignment and Timeline */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{assessment.assignedTo}</span>
                    </div>
                    {assessment.dueDate && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>Due: {assessment.dueDate}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors">
                      Update Status
                    </button>
                    <button className="bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAssessments.length === 0 && (
        <div className="text-center py-12">
          <Target className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-semibold text-gray-900">No risk assessments found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {selectedStatus === 'all' ? 'Create your first risk assessment' : `No assessments in ${selectedStatus} status`}
          </p>
        </div>
      )}
    </div>
  );
};

export default RiskAssessmentView;