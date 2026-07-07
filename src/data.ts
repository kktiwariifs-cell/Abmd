import { 
  ABHAPatient, 
  PatientIdentity, 
  HFRFacility, 
  HPRDoctor, 
  CareContext, 
  ConsentRequest, 
  FHIRResource, 
  ClinicalDocument, 
  GatewayLog, 
  AuditRecord, 
  BackgroundJob, 
  HospitalBranch 
} from './types';

export const INITIAL_ABHA_PATIENTS: ABHAPatient[] = [
  {
    id: 'abha-1',
    abhaNumber: '91-4823-1120-4356',
    abhaAddress: 'rahul.sharma@ndhm',
    patientUhid: 'UHID-2026-0012',
    name: 'Rahul Sharma',
    mobile: '9876543210',
    email: 'rahul.sharma@gmail.com',
    gender: 'M',
    dob: '1988-11-23',
    address: 'Flat 405, Sector 15, Dwarka',
    state: 'Delhi',
    district: 'South West Delhi',
    pinCode: '110075',
    status: 'ACTIVE',
    verificationMethod: 'AADHAAR',
    createdBy: 'Dr. Neha Patel',
    timestamp: '2026-07-01 10:15:30',
  },
  {
    id: 'abha-2',
    abhaNumber: '53-9012-7410-8532',
    abhaAddress: 'priya.gopal@ndhm',
    patientUhid: 'UHID-2026-0045',
    name: 'Priya Gopal',
    mobile: '8123456789',
    email: 'priya.gopal@yahoo.com',
    gender: 'F',
    dob: '1995-04-12',
    address: '12th Cross, Indiranagar',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
    pinCode: '560038',
    status: 'ACTIVE',
    verificationMethod: 'OTP',
    createdBy: 'Admin. Mohan Kumar',
    timestamp: '2026-07-02 14:22:15',
  },
  {
    id: 'abha-3',
    abhaNumber: '28-1194-5503-7621',
    abhaAddress: 'amit.patel@ndhm',
    patientUhid: 'UHID-2026-0098',
    name: 'Amit Patel',
    mobile: '9988776655',
    email: 'amit.patel@outlook.com',
    gender: 'M',
    dob: '1975-08-30',
    address: 'A-201, Shanti Nagar',
    state: 'Gujarat',
    district: 'Ahmedabad',
    pinCode: '380013',
    status: 'ACTIVE',
    verificationMethod: 'AADHAAR',
    createdBy: 'Dr. R.K. Shah',
    timestamp: '2026-07-03 11:05:00',
  },
  {
    id: 'abha-4',
    abhaNumber: '44-8921-6632-1084',
    abhaAddress: 'sunita.devi@ndhm',
    patientUhid: 'UHID-2026-0154',
    name: 'Sunita Devi',
    mobile: '7766554433',
    email: 'sunita.devi@gmail.com',
    gender: 'F',
    dob: '1963-01-15',
    address: 'Village - Rampur, Post - Bilaspur',
    state: 'Uttar Pradesh',
    district: 'Gorakhpur',
    pinCode: '273015',
    status: 'ACTIVE',
    verificationMethod: 'MOBILE',
    createdBy: 'Dr. Neha Patel',
    timestamp: '2026-07-04 09:30:45',
  },
];

export const INITIAL_PATIENTS: PatientIdentity[] = [
  {
    id: 'p-1',
    name: 'Rahul Sharma',
    uhid: 'UHID-2026-0012',
    dob: '1988-11-23',
    gender: 'Male',
    mobile: '9876543210',
    aadhaarHash: 'XXXX-XXXX-4321',
    address: 'Sector 15, Dwarka, New Delhi',
    matchingScore: 100,
    linkedHospitalIds: ['h-1', 'h-2'],
    relationships: [{ name: 'Suman Sharma', relation: 'Spouse', uhid: 'UHID-2026-0112' }],
  },
  {
    id: 'p-2',
    name: 'Priya Gopal',
    uhid: 'UHID-2026-0045',
    dob: '1995-04-12',
    gender: 'Female',
    mobile: '8123456789',
    aadhaarHash: 'XXXX-XXXX-9876',
    address: 'Indiranagar, Bengaluru, Karnataka',
    matchingScore: 100,
    linkedHospitalIds: ['h-1'],
    relationships: [{ name: 'Gopal Krishnan', relation: 'Father', uhid: 'UHID-2026-0155' }],
  },
  {
    id: 'p-3',
    name: 'Rahul K. Sharma',
    uhid: 'UHID-2026-1182',
    dob: '1988-11-20',
    gender: 'Male',
    mobile: '9876543210',
    aadhaarHash: 'XXXX-XXXX-4321',
    address: 'Sector 15, Dwarka, Delhi',
    matchingScore: 88,
    isDuplicate: true,
    linkedHospitalIds: ['h-2'],
    relationships: [],
  },
];

export const INITIAL_FACILITIES: HFRFacility[] = [
  {
    id: 'fac-1',
    hfrId: 'HFR-IN-DL-00123',
    name: 'Metro Superspeciality Hospital',
    type: 'Superspeciality Hospital',
    ownership: 'PRIVATE',
    nabhStatus: 'ACCREDITED',
    latitude: 28.5834,
    longitude: 77.3125,
    services: ['OPD', 'IPD', 'ICU', 'LAB', 'DIAGNOSTICS', 'EMERGENCY', 'CARDIOLOGY', 'NEUROLOGY'],
    departments: ['General Medicine', 'Cardiology', 'Pediatrics', 'Radiology', 'Pathology'],
    status: 'ACTIVE',
    qrCodeUrl: 'HFR-DL-00123-QR-CODE',
  },
  {
    id: 'fac-2',
    hfrId: 'HFR-IN-KA-00987',
    name: 'Indiranagar Health Clinic',
    type: 'Primary Clinic',
    ownership: 'PRIVATE',
    nabhStatus: 'COOPERATING',
    latitude: 12.9716,
    longitude: 77.5946,
    services: ['OPD', 'BASIC_LAB', 'PHARMACY'],
    departments: ['General Practice', 'Pediatrics', 'Dermatology'],
    status: 'ACTIVE',
    qrCodeUrl: 'HFR-KA-00987-QR-CODE',
  },
];

export const INITIAL_DOCTORS: HPRDoctor[] = [
  {
    id: 'doc-1',
    hprId: 'HPR-90-1283-4910-3841',
    name: 'Dr. Neha Patel',
    speciality: 'Cardiologist',
    qualification: 'MD, DM (Cardiology)',
    licenseNumber: 'DMC-2012-9843',
    registrationState: 'Delhi',
    digitalSignatureHash: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    status: 'VERIFIED',
    departments: ['Cardiology', 'General Medicine'],
    qrCodeUrl: 'HPR-NEHA-PATEL-QR',
  },
  {
    id: 'doc-2',
    hprId: 'HPR-12-8923-4411-9032',
    name: 'Dr. Rajesh Nair',
    speciality: 'Pediatrician',
    qualification: 'MD (Pediatrics)',
    licenseNumber: 'KMC-1998-7231',
    registrationState: 'Karnataka',
    digitalSignatureHash: 'sha256:f488c95213de3f135adcf2e212fef92427ae23a5463b34cd495991b72352b211',
    status: 'VERIFIED',
    departments: ['Pediatrics'],
    qrCodeUrl: 'HPR-RAJESH-NAIR-QR',
  },
];

export const INITIAL_CARE_CONTEXTS: CareContext[] = [
  {
    id: 'cc-1',
    referenceNumber: 'CC-OPD-109283',
    patientUhid: 'UHID-2026-0012',
    patientName: 'Rahul Sharma',
    visitType: 'OPD',
    visitDate: '2026-07-01',
    diagnosis: 'Essential Hypertension',
    practitionerName: 'Dr. Neha Patel',
    hospitalName: 'Metro Superspeciality Hospital',
    status: 'LINKED',
    documentsCount: 2,
  },
  {
    id: 'cc-2',
    referenceNumber: 'CC-LAB-209121',
    patientUhid: 'UHID-2026-0012',
    patientName: 'Rahul Sharma',
    visitType: 'LAB',
    visitDate: '2026-07-02',
    diagnosis: 'Lipid Profile Assessment',
    practitionerName: 'Dr. Neha Patel',
    hospitalName: 'Metro Superspeciality Hospital',
    status: 'LINKED',
    documentsCount: 1,
  },
  {
    id: 'cc-3',
    referenceNumber: 'CC-IPD-491238',
    patientUhid: 'UHID-2026-0045',
    patientName: 'Priya Gopal',
    visitType: 'IPD',
    visitDate: '2026-06-25',
    diagnosis: 'Acute Appendectomy',
    practitionerName: 'Dr. Rajesh Nair',
    hospitalName: 'Metro Superspeciality Hospital',
    status: 'OPEN',
    documentsCount: 3,
  },
];

export const INITIAL_CONSENTS: ConsentRequest[] = [
  {
    id: 'con-1',
    requestorName: 'Indiranagar Health Clinic',
    patientName: 'Rahul Sharma',
    patientUhid: 'UHID-2026-0012',
    purpose: 'CLINICAL',
    status: 'APPROVED',
    hospitalId: 'fac-1',
    doctorName: 'Dr. Rajesh Nair',
    dataTypes: ['PRESCRIPTION', 'LAB_REPORT'],
    accessMode: 'VIEW',
    permissionFrom: '2026-07-01',
    permissionTo: '2026-07-15',
    expiryDate: '2026-07-30',
    lastUpdated: '2026-07-01 11:20:00',
  },
  {
    id: 'con-2',
    requestorName: 'St. John Cardiology Research Centre',
    patientName: 'Priya Gopal',
    patientUhid: 'UHID-2026-0045',
    purpose: 'RESEARCH',
    status: 'REQUESTED',
    hospitalId: 'fac-1',
    doctorName: 'Dr. Neha Patel',
    dataTypes: ['PRESCRIPTION', 'DISCHARGE_SUMMARY', 'RADIOLOGY_REPORT'],
    accessMode: 'STORE',
    permissionFrom: '2026-07-05',
    permissionTo: '2027-07-05',
    expiryDate: '2026-07-12',
    lastUpdated: '2026-07-05 08:00:00',
  },
];

export const INITIAL_DOCUMENTS: ClinicalDocument[] = [
  {
    id: 'doc-file-1',
    type: 'PRESCRIPTION',
    patientName: 'Rahul Sharma',
    patientUhid: 'UHID-2026-0012',
    doctorName: 'Dr. Neha Patel',
    date: '2026-07-01',
    fileName: 'prescription_hyper_01.pdf',
    fileSize: '245 KB',
    hash: 'b3a8c12a89c9d4b2e8c21a998fe242a7812ee6491bc34ea4959c991b78e21a22',
    digitalSigned: true,
    fhirMapped: true,
  },
  {
    id: 'doc-file-2',
    type: 'LAB_REPORT',
    patientName: 'Rahul Sharma',
    patientUhid: 'UHID-2026-0012',
    doctorName: 'Dr. Neha Patel',
    date: '2026-07-02',
    fileName: 'lipid_profile_report.pdf',
    fileSize: '512 KB',
    hash: 'fa234b92b9bbf3c9a4dfde232c124ee243ee24a259c4b2ca59cf992e59b21034',
    digitalSigned: true,
    fhirMapped: true,
  },
  {
    id: 'doc-file-3',
    type: 'DISCHARGE_SUMMARY',
    patientName: 'Priya Gopal',
    patientUhid: 'UHID-2026-0045',
    doctorName: 'Dr. Rajesh Nair',
    date: '2026-06-28',
    fileName: 'discharge_appendectomy.pdf',
    fileSize: '1.2 MB',
    hash: '71a0e88219c0b1e42f9df2f1d2bc27bb3098e65922c04cb5991d9001b22e11ee',
    digitalSigned: true,
    fhirMapped: true,
  },
];

export const INITIAL_GATEWAY_LOGS: GatewayLog[] = [
  {
    id: 'g-log-1',
    timestamp: '2026-07-05 04:50:12',
    type: 'OUTBOUND',
    apiPath: '/v0.5/consent/requests/init',
    status: 'SUCCESS',
    responseCode: 202,
    durationMs: 145,
    payloadSize: '2.4 KB',
  },
  {
    id: 'g-log-2',
    timestamp: '2026-07-05 04:48:30',
    type: 'INBOUND',
    apiPath: '/v0.5/patients/find',
    status: 'SUCCESS',
    responseCode: 200,
    durationMs: 98,
    payloadSize: '1.8 KB',
  },
  {
    id: 'g-log-3',
    timestamp: '2026-07-05 04:45:15',
    type: 'OUTBOUND',
    apiPath: '/v0.5/health-information/hip/push',
    status: 'FAILED',
    responseCode: 504,
    durationMs: 5000,
    payloadSize: '12.5 KB',
    errorDetails: 'Gateway Timeout: ABDM Bridge is unresponsive',
  },
];

export const INITIAL_AUDIT_RECORDS: AuditRecord[] = [
  {
    id: 'aud-1',
    timestamp: '2026-07-05 04:30:10',
    actor: 'Dr. Neha Patel',
    action: 'VIEW_PATIENT_RECORD',
    module: 'HIU Services',
    details: 'Accessed health records for Rahul Sharma (UHID-2026-0012) via Consent ID con-1',
    ipAddress: '192.168.10.45',
    status: 'SUCCESS',
  },
  {
    id: 'aud-2',
    timestamp: '2026-07-05 04:15:22',
    actor: 'Admin. Mohan Kumar',
    action: 'ROTATE_KEYS',
    module: 'Security & Certificates',
    details: 'Initiated manual key rotation for ABDM Gateway Decryption key pair (RSA 2048)',
    ipAddress: '192.168.10.12',
    status: 'SUCCESS',
  },
  {
    id: 'aud-3',
    timestamp: '2026-07-05 03:45:00',
    actor: 'System (Auto)',
    action: 'TOKEN_REFRESH_FAILED',
    module: 'ABDM Gateway Integration',
    details: 'Failed to refresh ABDM Gateway OAuth token. Retrying in 60s',
    ipAddress: '10.0.4.192',
    status: 'WARNING',
  },
];

export const INITIAL_BACKGROUND_JOBS: BackgroundJob[] = [
  {
    id: 'job-1',
    name: 'ABDM Tx Retry Queue',
    schedule: 'Every 30 seconds',
    lastRun: '2026-07-05 04:56:30',
    nextRun: '2026-07-05 04:57:00',
    status: 'RUNNING',
    category: 'RETRY',
  },
  {
    id: 'job-2',
    name: 'HMS Care Context Sync',
    schedule: 'Every 5 minutes',
    lastRun: '2026-07-05 04:55:00',
    nextRun: '2026-07-05 05:00:00',
    status: 'ACTIVE',
    category: 'SYNC',
  },
  {
    id: 'job-3',
    name: 'ABDM Session Token Renewer',
    schedule: 'Every 20 minutes',
    lastRun: '2026-07-05 04:45:00',
    nextRun: '2026-07-05 05:05:00',
    status: 'ACTIVE',
    category: 'CERTIFICATE',
  },
  {
    id: 'job-4',
    name: 'Log Archiver & Cleanup',
    schedule: 'Daily at 01:00 AM',
    lastRun: '2026-07-05 01:00:00',
    nextRun: '2026-07-06 01:00:00',
    status: 'ACTIVE',
    category: 'CLEANUP',
  },
];

export const INITIAL_BRANCHES: HospitalBranch[] = [
  {
    id: 'br-1',
    name: 'Metro Superspeciality - South Extension Branch',
    location: 'New Delhi, DL',
    abhaLinkedCount: 3450,
    recordsSharedCount: 12900,
    apiLimitMax: 100000,
    apiUsedCount: 38410,
    status: 'ACTIVE',
  },
  {
    id: 'br-2',
    name: 'Metro Superspeciality - Indiranagar Branch',
    location: 'Bengaluru, KA',
    abhaLinkedCount: 1980,
    recordsSharedCount: 5430,
    apiLimitMax: 50000,
    apiUsedCount: 14210,
    status: 'ACTIVE',
  },
  {
    id: 'br-3',
    name: 'Metro Superspeciality - Satellite Branch',
    location: 'Ahmedabad, GJ',
    abhaLinkedCount: 890,
    recordsSharedCount: 1120,
    apiLimitMax: 20000,
    apiUsedCount: 4120,
    status: 'ACTIVE',
  },
];

export const ABDM_MILESTONES = [
  { name: 'Gateway Handshake & Heartbeat', status: 'COMPLETED', progress: 100, date: '2026-04-10' },
  { name: 'ABHA Integration (V1 & V2)', status: 'COMPLETED', progress: 100, date: '2026-04-28' },
  { name: 'HFR & HPR Node Syncing', status: 'COMPLETED', progress: 100, date: '2026-05-15' },
  { name: 'Care Context Discovery Engine', status: 'COMPLETED', progress: 100, date: '2026-06-05' },
  { name: 'Consent Manager (HIP/HIU flow)', status: 'COMPLETED', progress: 100, date: '2026-06-20' },
  { name: 'FHIR Translation (15+ resources)', status: 'COMPLETED', progress: 100, date: '2026-07-01' },
  { name: 'Production Verification (Secured Certs)', status: 'IN_PROGRESS', progress: 75, date: 'Estimated: 2026-07-15' },
];

export const SAMPLE_FHIR_RESOURCES: { [key: string]: string } = {
  Patient: `{
  "resourceType": "Patient",
  "id": "pat-0012",
  "identifier": [
    {
      "system": "https://healthid.ndhm.gov.in",
      "value": "91-4823-1120-4356"
    }
  ],
  "name": [
    {
      "text": "Rahul Sharma",
      "family": "Sharma",
      "given": ["Rahul"]
    }
  ],
  "telecom": [
    {
      "system": "phone",
      "value": "9876543210"
    }
  ],
  "gender": "male",
  "birthDate": "1988-11-23"
}`,
  Observation: `{
  "resourceType": "Observation",
  "id": "obs-011",
  "status": "final",
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/observation-category",
          "code": "vital-signs",
          "display": "Vital Signs"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "85354-9",
        "display": "Blood pressure panel with all children"
      }
    ]
  },
  "subject": {
    "reference": "Patient/pat-0012"
  },
  "effectiveDateTime": "2026-07-01T10:30:00Z",
  "component": [
    {
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "8480-6",
            "display": "Systolic blood pressure"
          }
        ]
      },
      "valueQuantity": {
        "value": 138,
        "unit": "mmHg",
        "system": "http://unitsofmeasure.org",
        "code": "mm[Hg]"
      }
    },
    {
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "8462-4",
            "display": "Diastolic blood pressure"
          }
        ]
      },
      "valueQuantity": {
        "value": 85,
        "unit": "mmHg",
        "system": "http://unitsofmeasure.org",
        "code": "mm[Hg]"
      }
    }
  ]
}`,
  Prescription: `{
  "resourceType": "MedicationRequest",
  "id": "med-rx-001",
  "status": "active",
  "intent": "order",
  "subject": {
    "reference": "Patient/pat-0012"
  },
  "authoredOn": "2026-07-01",
  "requester": {
    "reference": "Practitioner/doc-1",
    "display": "Dr. Neha Patel"
  },
  "dosageInstruction": [
    {
      "text": "Amlodipine 5mg - once daily in morning",
      "timing": {
        "repeat": {
          "frequency": 1,
          "period": 1,
          "periodUnit": "d"
        }
      }
    }
  ]
}`
};
