// User & Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'analyst' | 'viewer' | 'auditor';
  department: string;
  avatar?: string;
  lastLogin: string;
  createdAt: string;
}

// Asset Types
export interface Asset {
  id: string;
  name: string;
  type: 'server' | 'database' | 'application' | 'network' | 'endpoint' | 'cloud';
  category: string;
  description: string;
  
  // Classification
  criticality: 'critical' | 'high' | 'medium' | 'low';
  confidentialityLevel: 'public' | 'internal' | 'confidential' | 'restricted';
  
  // Technical Details
  ipAddress?: string;
  hostname?: string;
  operatingSystem?: string;
  location: string;
  
  // Ownership
  owner: string;
  technicalContact: string;
  department: string;
  
  // Security Status
  status: 'secure' | 'vulnerable' | 'at_risk' | 'compromised';
  riskScore: number;
  vulnerabilities: number;
  lastScanned: string;
  
  // Metadata
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// Vulnerability Types
export interface Vulnerability {
  id: string;
  assetId: string;
  cveId?: string;
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  cvssScore: number;
  status: 'open' | 'acknowledged' | 'in_progress' | 'resolved' | 'accepted';
  discoveredDate: string;
  resolvedDate?: string;
  remediationPlan?: string;
  assignedTo?: string;
  targetDate?: string;
}

// Threat Intelligence Types
export interface ThreatIntelligence {
  id: string;
  title: string;
  description: string;
  category: 'malware' | 'ransomware' | 'phishing' | 'ddos' | 'insider_threat' | 'apt' | 'zero_day' | 'vulnerability';
  severity: 'critical' | 'high' | 'medium' | 'low';
  source: string;
  sourceUrl?: string;
  affectedAssets: number;
  attackVector?: 'network' | 'adjacent' | 'local' | 'physical';
  timestamp: string;
  status: 'active' | 'contained' | 'resolved';
  tags?: string[];
  confidenceLevel?: number;
}

// Risk Assessment Types
export interface RiskAssessment {
  id: string;
  assetId: string;
  threatId?: string;
  threat: string;
  vulnerability?: string;
  
  // Risk Analysis
  likelihood: number; // 1-10
  impact: number; // 1-10
  riskScore: number; // calculated
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  
  // Impact Categories
  financialImpact?: number;
  operationalImpact?: string;
  reputationalImpact?: string;
  
  // Risk Treatment
  treatmentOption: 'mitigate' | 'accept' | 'transfer' | 'avoid';
  mitigationStrategy: string;
  controlMeasures?: string[];
  residualRiskScore?: number;
  
  // Assignment
  assignedTo: string;
  status: 'identified' | 'analyzing' | 'mitigating' | 'resolved' | 'accepted';
  priority: number;
  dueDate?: string;
  
  // Tracking
  assessmentDate: string;
  lastReviewDate?: string;
  nextReviewDate?: string;
  
  createdAt: string;
  updatedAt: string;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  userId: string;
  user: string;
  action: string;
  resource: string;
  resourceType: string;
  resourceId?: string;
  ipAddress?: string;
  location?: string;
  status: 'success' | 'failure';
  severity: 'info' | 'warning' | 'error' | 'critical';
  details: string;
  changes?: Record<string, any>;
  timestamp: string;
}

// Compliance Types
export interface ComplianceControl {
  id: string;
  controlId: string;
  framework: 'ISO27001' | 'NIST-CSF' | 'CIS' | 'PCI-DSS' | 'HIPAA';
  title: string;
  description: string;
  controlType: 'preventive' | 'detective' | 'corrective';
  implementationStatus: 'not_started' | 'in_progress' | 'implemented' | 'not_applicable';
  complianceScore: number;
  responsibleParty: string;
  lastAssessmentDate: string;
  nextAssessmentDate: string;
}

// Report Types
export interface Report {
  id: string;
  reportType: 'executive_summary' | 'risk_assessment' | 'compliance' | 'threat_intel' | 'asset_inventory';
  title: string;
  description: string;
  dateRangeStart: string;
  dateRangeEnd: string;
  format: 'pdf' | 'excel' | 'csv' | 'json';
  status: 'generating' | 'completed' | 'failed';
  generatedAt?: string;
  createdBy: string;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'alert' | 'warning' | 'info' | 'reminder';
  severity?: 'critical' | 'high' | 'medium' | 'low';
  resourceType?: string;
  resourceId?: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

// Dashboard Metrics Types
export interface DashboardMetrics {
  totalAssets: number;
  criticalAssets: number;
  vulnerableAssets: number;
  avgRiskScore: number;
  criticalThreats: number;
  activeAssessments: number;
  resolvedRisks: number;
  complianceScore: number;
}

