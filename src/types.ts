export interface ABHAPatient {
  id: string;
  abhaNumber: string;
  abhaAddress: string;
  patientUhid: string;
  name: string;
  mobile: string;
  email: string;
  gender: 'M' | 'F' | 'O';
  dob: string;
  address: string;
  state: string;
  district: string;
  pinCode: string;
  status: 'ACTIVE' | 'DEACTIVATED' | 'MERGED';
  verificationMethod: 'AADHAAR' | 'MOBILE' | 'VID' | 'OTP';
  createdBy: string;
  timestamp: string;
}

export interface PatientIdentity {
  id: string;
  name: string;
  uhid: string;
  dob: string;
  gender: string;
  mobile: string;
  aadhaarHash: string;
  address: string;
  matchingScore?: number;
  isDuplicate?: boolean;
  linkedHospitalIds: string[];
  relationships: Array<{ name: string; relation: string; uhid: string }>;
}

export interface HFRFacility {
  id: string;
  hfrId: string;
  name: string;
  type: string;
  ownership: 'GOVERNMENT' | 'PRIVATE' | 'TRUST' | 'PPP';
  nabhStatus: 'ACCREDITED' | 'COOPERATING' | 'NOT_ACCREDITED';
  latitude: number;
  longitude: number;
  services: string[];
  departments: string[];
  branchId?: string;
  status: 'ACTIVE' | 'INACTIVE';
  qrCodeUrl?: string;
}

export interface HPRDoctor {
  id: string;
  hprId: string;
  name: string;
  speciality: string;
  qualification: string;
  licenseNumber: string;
  registrationState: string;
  digitalSignatureHash: string;
  status: 'VERIFIED' | 'PENDING' | 'EXPIRED';
  departments: string[];
  qrCodeUrl?: string;
}

export interface CareContext {
  id: string;
  referenceNumber: string;
  patientUhid: string;
  patientName: string;
  visitType: 'OPD' | 'IPD' | 'EMERGENCY' | 'LAB' | 'RADIOLOGY';
  visitDate: string;
  diagnosis: string;
  practitionerName: string;
  hospitalName: string;
  status: 'OPEN' | 'CLOSED' | 'LINKED';
  documentsCount: number;
}

export interface ConsentRequest {
  id: string;
  requestorName: string;
  patientName: string;
  patientUhid: string;
  purpose: 'CLINICAL' | 'RESEARCH' | 'PUBLIC_HEALTH' | 'EMERGENCY';
  status: 'REQUESTED' | 'APPROVED' | 'REJECTED' | 'EXPIRED' | 'WITHDRAWN' | 'SUSPENDED';
  hospitalId: string;
  doctorName: string;
  dataTypes: string[]; // Prescription, LabReport, DischargeSummary, etc.
  accessMode: 'VIEW' | 'STORE' | 'STREAM';
  permissionFrom: string;
  permissionTo: string;
  expiryDate: string;
  lastUpdated: string;
}

export interface FHIRResource {
  id: string;
  resourceType: string;
  patientName: string;
  date: string;
  rawJson: string;
  isValid: boolean;
  version: string;
}

export interface ClinicalDocument {
  id: string;
  type: 'PRESCRIPTION' | 'LAB_REPORT' | 'DISCHARGE_SUMMARY' | 'RADIOLOGY_REPORT' | 'OT_NOTES' | 'VACCINATION' | 'REFERRAL';
  patientName: string;
  patientUhid: string;
  doctorName: string;
  date: string;
  fileName: string;
  fileSize: string;
  hash: string;
  digitalSigned: boolean;
  fhirMapped: boolean;
}

export interface GatewayLog {
  id: string;
  timestamp: string;
  type: 'INBOUND' | 'OUTBOUND';
  apiPath: string;
  status: 'SUCCESS' | 'FAILED' | 'RETRYING';
  responseCode: number;
  durationMs: number;
  payloadSize: string;
  errorDetails?: string;
}

export interface AuditRecord {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  status: 'SUCCESS' | 'WARNING' | 'CRITICAL';
}

export interface BackgroundJob {
  id: string;
  name: string;
  schedule: string;
  lastRun: string;
  nextRun: string;
  status: 'ACTIVE' | 'RUNNING' | 'PAUSED' | 'FAILED';
  category: 'RETRY' | 'SYNC' | 'CERTIFICATE' | 'CLEANUP';
}

export interface HospitalBranch {
  id: string;
  name: string;
  location: string;
  abhaLinkedCount: number;
  recordsSharedCount: number;
  apiLimitMax: number;
  apiUsedCount: number;
  status: 'ACTIVE' | 'INACTIVE';
}
