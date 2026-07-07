import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  Search, 
  Building2, 
  UserCheck, 
  Heart, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  FileCode, 
  FileText, 
  Network, 
  Cpu, 
  Key, 
  Clock, 
  Bell, 
  BarChart, 
  Sliders, 
  Database, 
  Compass, 
  HelpCircle, 
  AlertOctagon, 
  Menu, 
  X,
  Server,
  FileCheck,
  Braces,
  Sparkles
} from 'lucide-react';

// Types and Initial mock data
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

import {
  INITIAL_ABHA_PATIENTS,
  INITIAL_PATIENTS,
  INITIAL_FACILITIES,
  INITIAL_DOCTORS,
  INITIAL_CARE_CONTEXTS,
  INITIAL_CONSENTS,
  INITIAL_DOCUMENTS,
  INITIAL_GATEWAY_LOGS,
  INITIAL_AUDIT_RECORDS,
  INITIAL_BACKGROUND_JOBS,
  INITIAL_BRANCHES
} from './data';

// Components
import DashboardView from './components/DashboardView';
import AbhaAndPatientView from './components/AbhaAndPatientView';
import RegistryManagementView from './components/RegistryManagementView';
import CareAndConsentView from './components/CareAndConsentView';
import HipHiuRecordExchangeView from './components/HipHiuRecordExchangeView';
import FhirAndIntegrationView from './components/FhirAndIntegrationView';
import SecurityAndAuditView from './components/SecurityAndAuditView';
import AdminAndMultiHospitalView from './components/AdminAndMultiHospitalView';

// Module specifications
interface ModuleItem {
  id: number;
  name: string;
  category: 'CORE' | 'CLINICAL' | 'SECURITY' | 'ADMIN';
  icon: React.ComponentType<any>;
  description: string;
}

const MODULES_LIST: ModuleItem[] = [
  { id: 1, name: 'Dashboard Analytics', category: 'CORE', icon: TrendingUp, description: 'National exchange stats and transaction monitors.' },
  { id: 2, name: 'ABHA Management', category: 'CORE', icon: Activity, description: 'Aadhaar ABHA ID creation and OTP verification.' },
  { id: 3, name: 'Patient Identity (MPI)', category: 'CORE', icon: UserCheck, description: 'Master Patient Index matching and duplicate resolution.' },
  { id: 4, name: 'HFR Facility Registry', category: 'CORE', icon: Building2, description: 'Hospital node registering and GIS location.' },
  { id: 5, name: 'HPR Doctor Registry', category: 'CORE', icon: ShieldCheck, description: 'Practitioner licenses and digital signature keys.' },
  { id: 6, name: 'Care Context Engine', category: 'CORE', icon: Heart, description: 'Clinical encounter mappings and visit bindings.' },
  { id: 7, name: 'Consent Manager', category: 'CORE', icon: Layers, description: 'Patient-controlled granular access approvals.' },
  
  { id: 8, name: 'HIP Data Provider', category: 'CLINICAL', icon: Network, description: 'Diffie-Hellman encryption and outward exchange.' },
  { id: 9, name: 'HIU Records Viewer', category: 'CLINICAL', icon: Compass, description: 'Patient records retrieval and clinical timeline.' },
  { id: 10, name: 'FHIR Resource Engine', category: 'CLINICAL', icon: FileCode, description: 'HL7 compliant schema translated to JSON.' },
  { id: 11, name: 'Clinical Document Manager', category: 'CLINICAL', icon: FileText, description: 'Digital PDF signature vaults and SHA256 checksums.' },
  { id: 12, name: 'Health Record Exchange', category: 'CLINICAL', icon: Database, description: 'Cross-network secure medical files transmission.' },
  { id: 13, name: 'ABDM Gateway Integration', category: 'CLINICAL', icon: Server, description: 'Sandbox handshakes, heartbeat logs, webhook tests.' },
  { id: 14, name: 'API Integration Hub', category: 'CLINICAL', icon: Cpu, description: 'REST / SOAP adapter mapping builder.' },

  { id: 15, name: 'Security & Certificates', category: 'SECURITY', icon: Key, description: 'RSA-2048 rotations and TLS block configurations.' },
  { id: 16, name: 'Audit & Compliance', category: 'SECURITY', icon: FileCheck, description: 'Every system access and signature logs audited.' },
  { id: 17, name: 'Notification Engine', category: 'SECURITY', icon: Bell, description: 'Automated SMS, Email, and WhatsApp dispatch.' },
  { id: 18, name: 'Scheduler & Queue', category: 'SECURITY', icon: Clock, description: 'Retry buffers and asynchronous cron jobs.' },

  { id: 19, name: 'National Reports', category: 'ADMIN', icon: BarChart, description: 'Compile metrics for NHA sandbox handshakes.' },
  { id: 20, name: 'Global Configuration', category: 'ADMIN', icon: Sliders, description: 'Connection timeout limits and locales.' },
  { id: 21, name: 'Developer Console', category: 'ADMIN', icon: Braces, description: 'API playground, JSON validators, and debug terminal.' },
  { id: 22, name: 'Multi-Hospital Tenant', category: 'ADMIN', icon: Sparkles, description: 'Manage separate branch API limits and caps.' }
];

const getPageBackgroundClass = (id: number) => {
  const rotation = (id - 1) % 3;
  if (rotation === 0) {
    return 'bg-lavender-velvet theme-lavender';
  } else if (rotation === 1) {
    return 'bg-mint-fresh theme-mint';
  } else {
    return 'bg-sand-warm theme-sand';
  }
};

export default function App() {
  // Navigation
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeModule = MODULES_LIST.find(m => m.id === activeModuleId) || MODULES_LIST[0];

  // Core Persistent State
  const [abhaPatients, setAbhaPatients] = useState<ABHAPatient[]>(INITIAL_ABHA_PATIENTS);
  const [patients, setPatients] = useState<PatientIdentity[]>(INITIAL_PATIENTS);
  const [facilities, setFacilities] = useState<HFRFacility[]>(INITIAL_FACILITIES);
  const [doctors, setDoctors] = useState<HPRDoctor[]>(INITIAL_DOCTORS);
  const [careContexts, setCareContexts] = useState<CareContext[]>(INITIAL_CARE_CONTEXTS);
  const [consents, setConsents] = useState<ConsentRequest[]>(INITIAL_CONSENTS);
  const [documents, setDocuments] = useState<ClinicalDocument[]>(INITIAL_DOCUMENTS);
  const [gatewayLogs, setGatewayLogs] = useState<GatewayLog[]>(INITIAL_GATEWAY_LOGS);
  const [audits, setAudits] = useState<AuditRecord[]>(INITIAL_AUDIT_RECORDS);
  const [jobs, setJobs] = useState<BackgroundJob[]>(INITIAL_BACKGROUND_JOBS);
  const [branches, setBranches] = useState<HospitalBranch[]>(INITIAL_BRANCHES);

  // Core Mutation Handlers
  const handleAddAbha = (patient: ABHAPatient) => {
    setAbhaPatients(prev => [patient, ...prev]);
    // Log Audit
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'ABHA_CREATED',
      module: 'ABHA Management',
      details: `Generated new ABHA account (${patient.abhaAddress}) for ${patient.name}.`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleUpdateAbhaStatus = (id: string, status: ABHAPatient['status']) => {
    setAbhaPatients(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    const target = abhaPatients.find(p => p.id === id);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'ABHA_STATUS_UPDATE',
      module: 'ABHA Management',
      details: `Modified ABHA (${target?.abhaAddress}) status mapping to ${status}.`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleMergePatients = (p1Id: string, p2Id: string) => {
    setPatients(prev => prev.map(p => p.id === p2Id ? { ...p, isDuplicate: false, matchingScore: 100 } : p));
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Systems Resolver',
      action: 'IDENTITY_MERGE',
      module: 'Patient Identity (MPI)',
      details: `Merged duplicate patients (ID: ${p2Id}) into primary Master index ${p1Id}`,
      ipAddress: '10.0.4.192',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleAddFacility = (fac: HFRFacility) => {
    setFacilities(prev => [fac, ...prev]);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'HFR_REGISTER',
      module: 'HFR Facility Registry',
      details: `Registered new hospital node HFR: ${fac.hfrId} - ${fac.name}`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleAddDoctor = (doc: HPRDoctor) => {
    setDoctors(prev => [doc, ...prev]);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Credentialing Board',
      action: 'HPR_REGISTER',
      module: 'HPR Doctor Registry',
      details: `Licensed clinician registered: HPR: ${doc.hprId} - ${doc.name}`,
      ipAddress: '192.168.10.45',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleVerifyDoctor = (id: string) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, status: 'VERIFIED' } : d));
    const target = doctors.find(d => d.id === id);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'DOCTOR_SIGNATURE_VERIFIED',
      module: 'HPR Doctor Registry',
      details: `Cryptographically re-verified practitioner credential & signing keys for ${target?.name}`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
    alert(`Successfully verified digital signature credentials for ${target?.name}`);
  };

  const handleAddCareContext = (context: CareContext) => {
    setCareContexts(prev => [context, ...prev]);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: context.practitionerName,
      action: 'CARE_CONTEXT_CREATE',
      module: 'Care Context Engine',
      details: `Encounter context CC: ${context.referenceNumber} created for patient ${context.patientUhid}`,
      ipAddress: '192.168.10.45',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleUpdateCareContextStatus = (id: string, status: CareContext['status']) => {
    setCareContexts(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    const target = careContexts.find(c => c.id === id);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'CARE_CONTEXT_SYNC',
      module: 'Care Context Engine',
      details: `Synchronized encounter CC: ${target?.referenceNumber} status mapping to ${status}`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleAddConsent = (req: ConsentRequest) => {
    setConsents(prev => [req, ...prev]);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: req.doctorName,
      action: 'CONSENT_REQUESTED',
      module: 'Consent Manager',
      details: `Consent request con: ${req.id} dispatched to PHR for ${req.patientName}`,
      ipAddress: '192.168.10.45',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleUpdateConsentStatus = (id: string, status: ConsentRequest['status']) => {
    setConsents(prev => prev.map(c => c.id === id ? { ...c, status, lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 19) } : c));
    const target = consents.find(c => c.id === id);
    
    // Auto sync records fetch if approved
    if (status === 'APPROVED') {
      const log: GatewayLog = {
        id: `g-log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        type: 'INBOUND',
        apiPath: `/v0.5/consent/requests/on-approve`,
        status: 'SUCCESS',
        responseCode: 200,
        durationMs: 120,
        payloadSize: '4.8 KB'
      };
      setGatewayLogs(prev => [log, ...prev]);
    }

    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Systems Resolver',
      action: `CONSENT_${status}`,
      module: 'Consent Manager',
      details: `Consent request con: ${id} lifecycle updated to state ${status}`,
      ipAddress: '10.0.4.192',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleUploadDocument = (doc: ClinicalDocument) => {
    setDocuments(prev => [doc, ...prev]);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: doc.doctorName,
      action: 'DOCUMENT_UPLOADED',
      module: 'Clinical Document Manager',
      details: `Secure PDF signed and archived: ${doc.fileName} with content SHA ${doc.hash.substring(0, 10)}...`,
      ipAddress: '192.168.10.45',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleUpdateJobStatus = (id: string, status: BackgroundJob['status']) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status } : j));
    const target = jobs.find(j => j.id === id);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'System Daemon',
      action: `JOB_${status}`,
      module: 'Scheduler & Queue',
      details: `Cron job scheduler ${target?.name} state changed to ${status}`,
      ipAddress: '127.0.0.1',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleUpdateBranchLimit = (id: string, limit: number) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, apiLimitMax: limit } : b));
    const target = branches.find(b => b.id === id);
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'BRANCH_LIMIT_ADJUST',
      module: 'Multi-Hospital Tenant',
      details: `Adjusted API usage cap threshold on ${target?.name} to max ${limit}`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  const handleToggleBranchStatus = (id: string) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, status: b.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } : b));
    const target = branches.find(b => b.id === id);
    const nextState = target?.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    const audit: AuditRecord = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actor: 'Admin. Mohan Kumar',
      action: 'BRANCH_TOGGLE',
      module: 'Multi-Hospital Tenant',
      details: `Changed subscription tenant state on ${target?.name} to ${nextState}`,
      ipAddress: '192.168.10.12',
      status: 'SUCCESS'
    };
    setAudits(prev => [audit, ...prev]);
  };

  // Sidebar grouping filter
  const filteredModules = MODULES_LIST.filter(mod => 
    mod.name.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
    mod.description.toLowerCase().includes(sidebarSearch.toLowerCase())
  );

  const modulesByGroup = {
    CORE: filteredModules.filter(m => m.category === 'CORE'),
    CLINICAL: filteredModules.filter(m => m.category === 'CLINICAL'),
    SECURITY: filteredModules.filter(m => m.category === 'SECURITY'),
    ADMIN: filteredModules.filter(m => m.category === 'ADMIN')
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* Mobile Header Banner */}
      <div className="md:hidden header-magenta-gradient border-b border-rose-950/40 p-4 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2 relative z-10">
          <Server className="h-5 w-5 text-rose-300 animate-pulse" />
          <span className="font-bold text-sm tracking-wide text-white uppercase font-display">ABDM Exchange Hub</span>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
          className="relative z-10 p-1.5 text-rose-100 hover:text-white border border-rose-500/20 rounded bg-black/30 transition-colors"
        >
          {mobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Sidebar navigation */}
      <aside className={`w-full md:w-[280px] sidebar-sand-gradient border-r border-[#c8a28f]/40 shrink-0 flex flex-col justify-between p-4 z-40 transition-all ${
        mobileMenuOpen ? 'block' : 'hidden md:flex'
      }`}>
        <div className="space-y-4">
          {/* Logo */}
          <div className="hidden md:flex items-center gap-2 pb-2 border-b border-[#cfa38f]/40">
            <Server className="h-5 w-5 text-[#2e1d0f]" />
            <div>
              <span className="font-bold text-xs tracking-wide text-[#2e1d0f] uppercase block font-mono">ABDM EXCHANGE</span>
              <span className="text-[10px] text-[#5c4028]/85 block">Standalone Middleware platform</span>
            </div>
          </div>

          {/* Search Modules Filter */}
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#8c6b4f]" />
            <input
              type="text"
              placeholder="Search 22 modules..."
              value={sidebarSearch}
              onChange={e => setSidebarSearch(e.target.value)}
              className="w-full bg-white/55 text-[#2e1d0f] placeholder-[#8c6b4f]/70 text-xs pl-8 pr-3 py-2 rounded-md border border-[#cfa38f]/50 focus:outline-none focus:border-[#4a2e16] focus:bg-white/85 font-mono"
            />
          </div>

          {/* Categorized List */}
          <nav className="space-y-4 overflow-y-auto max-h-[500px] pr-1 custom-scrollbar">
            {Object.entries(modulesByGroup).map(([group, list]) => {
              if (list.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <h4 className="text-[9px] font-extrabold text-[#8c6b4f] tracking-widest uppercase px-2">
                    {group} MODULES
                  </h4>
                  <div className="space-y-0.5">
                    {list.map(mod => {
                      const Icon = mod.icon;
                      const isActive = activeModuleId === mod.id;
                      return (
                        <button
                          key={mod.id}
                          onClick={() => {
                            setActiveModuleId(mod.id);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-xs transition-colors group ${
                            isActive 
                              ? 'bg-[#cfa38f]/25 text-[#2e1d0f] border border-[#cfa38f]/50 font-bold' 
                              : 'text-[#4a2e16]/85 hover:text-[#2e1d0f] hover:bg-[#eddcd0]/75 border border-transparent'
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${isActive ? 'text-[#2e1d0f]' : 'text-[#5c4028]/80 group-hover:text-[#4a2e16]'}`} />
                          <span className="truncate">{mod.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer branding */}
        <div className="pt-4 border-t border-[#cfa38f]/40 text-[10px] text-[#8c6b4f] font-mono flex justify-between">
          <span>Client: Sandbox-Node-4</span>
          <span>v1.2.0</span>
        </div>
      </aside>

      {/* Main Content Stage */}
      <main className={`flex-1 p-6 overflow-y-auto h-[calc(100vh-60px)] md:h-screen transition-all duration-500 custom-scrollbar ${getPageBackgroundClass(activeModuleId)}`}>
        {/* Page Header Banner */}
        <header className="header-magenta-gradient p-5 rounded-2xl mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl text-white relative overflow-hidden shrink-0">
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[9px] font-extrabold uppercase tracking-widest bg-rose-700 text-white px-2.5 py-1 rounded border border-rose-600/30">
                {activeModule.category} MODULE
              </span>
              <span className="text-[10px] bg-rose-950/40 text-rose-200 border border-rose-500/30 px-2 py-0.5 rounded font-mono font-bold">
                M2/M3 Sandbox Compliant
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-white tracking-tight mt-1.5 flex items-center gap-2 font-display">
              {activeModule.name}
            </h1>
            <p className="text-xs text-rose-100/90 mt-1 font-sans max-w-3xl leading-relaxed font-medium">
              {activeModule.description}
            </p>
          </div>
          
          <div className="flex items-center gap-3 bg-black/40 px-3 py-2 rounded-xl border border-rose-500/20 font-mono text-[11px] relative z-10 text-rose-100 font-bold self-end sm:self-auto ml-10 sm:ml-0">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Gateway Node State: <span className="text-emerald-400 font-extrabold">ONLINE</span></span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeModuleId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="h-full"
          >
            {/* MODULE 1: Dashboard */}
            {activeModuleId === 1 && (
              <DashboardView
                abhaCount={abhaPatients.filter(p => p.status === 'ACTIVE').length}
                consentCount={consents.length}
                recordsShared={documents.length}
                recordsRetrieved={7} // Mock fetch counts
                failedCount={1}
                onNavigate={(index) => setActiveModuleId(index)}
              />
            )}

            {/* MODULE 2 & 3: ABHA Management & Patient Identity */}
            {(activeModuleId === 2 || activeModuleId === 3) && (
              <AbhaAndPatientView
                patients={patients}
                abhaPatients={abhaPatients}
                onAddAbha={handleAddAbha}
                onUpdateAbhaStatus={handleUpdateAbhaStatus}
                onMergePatients={handleMergePatients}
              />
            )}

            {/* MODULE 4 & 5: HFR & HPR Node registries */}
            {(activeModuleId === 4 || activeModuleId === 5) && (
              <RegistryManagementView
                facilities={facilities}
                doctors={doctors}
                onAddFacility={handleAddFacility}
                onAddDoctor={handleAddDoctor}
                onVerifyDoctor={handleVerifyDoctor}
              />
            )}

            {/* MODULE 6 & 7: Care Context & Consent Manager */}
            {(activeModuleId === 6 || activeModuleId === 7) && (
              <CareAndConsentView
                careContexts={careContexts}
                consents={consents}
                abhaPatients={abhaPatients}
                onAddCareContext={handleAddCareContext}
                onUpdateCareContextStatus={handleUpdateCareContextStatus}
                onAddConsent={handleAddConsent}
                onUpdateConsentStatus={handleUpdateConsentStatus}
              />
            )}

            {/* MODULE 8, 9, 11 & 12: HIP, HIU, Record Exchange & Doc Manager */}
            {(activeModuleId === 8 || activeModuleId === 9 || activeModuleId === 11 || activeModuleId === 12) && (
              <HipHiuRecordExchangeView
                documents={documents}
                consents={consents}
                onUploadDocument={handleUploadDocument}
              />
            )}

            {/* MODULE 10, 13, 14 & 21: FHIR resource engine, Gateway, API Hub & Sandbox */}
            {(activeModuleId === 10 || activeModuleId === 13 || activeModuleId === 14 || activeModuleId === 21) && (
              <FhirAndIntegrationView
                logs={gatewayLogs}
                onTriggerApiTest={(log) => setGatewayLogs(prev => [log, ...prev])}
              />
            )}

            {/* MODULE 15, 16, 17 & 18: Security, Audits, Notifications & Schedulers */}
            {(activeModuleId === 15 || activeModuleId === 16 || activeModuleId === 17 || activeModuleId === 18) && (
              <SecurityAndAuditView
                audits={audits}
                jobs={jobs}
                onAddAudit={(aud) => setAudits(prev => [aud, ...prev])}
                onUpdateJobStatus={handleUpdateJobStatus}
              />
            )}

            {/* MODULE 19, 20 & 22: Reports, Configuration, Multi-Hospital management */}
            {(activeModuleId === 19 || activeModuleId === 20 || activeModuleId === 22) && (
              <AdminAndMultiHospitalView
                branches={branches}
                onUpdateBranchLimit={handleUpdateBranchLimit}
                onToggleBranchStatus={handleToggleBranchStatus}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}
