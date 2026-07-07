import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Layers, 
  FileCheck, 
  Plus, 
  Calendar, 
  User, 
  Activity, 
  FileText, 
  AlertOctagon, 
  Check, 
  X, 
  ShieldAlert, 
  Clock, 
  QrCode, 
  Lock 
} from 'lucide-react';
import { CareContext, ConsentRequest, ABHAPatient } from '../types';

interface CareAndConsentViewProps {
  careContexts: CareContext[];
  consents: ConsentRequest[];
  abhaPatients: ABHAPatient[];
  onAddCareContext: (context: CareContext) => void;
  onUpdateCareContextStatus: (id: string, status: 'OPEN' | 'CLOSED' | 'LINKED') => void;
  onAddConsent: (consent: ConsentRequest) => void;
  onUpdateConsentStatus: (id: string, status: ConsentRequest['status']) => void;
}

export default function CareAndConsentView({
  careContexts,
  consents,
  abhaPatients,
  onAddCareContext,
  onUpdateCareContextStatus,
  onAddConsent,
  onUpdateConsentStatus
}: CareAndConsentViewProps) {
  const [activeTab, setActiveTab] = useState<'CARE' | 'CONSENT'>('CARE');

  // Care context states
  const [showAddContext, setShowAddContext] = useState(false);
  const [newUhid, setNewUhid] = useState(abhaPatients[0]?.patientUhid || 'UHID-2026-0012');
  const [newVisitType, setNewVisitType] = useState<'OPD' | 'IPD' | 'EMERGENCY' | 'LAB' | 'RADIOLOGY'>('OPD');
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newDoctor, setNewDoctor] = useState('Dr. Neha Patel');
  const [newHospital, setNewHospital] = useState('Metro Superspeciality Hospital');

  // Consent states
  const [selectedConsent, setSelectedConsent] = useState<ConsentRequest | null>(consents[0]);
  const [showAddConsent, setShowAddConsent] = useState(false);

  // New Consent Form
  const [consentPatientUhid, setConsentPatientUhid] = useState(abhaPatients[0]?.patientUhid || 'UHID-2026-0012');
  const [consentPurpose, setConsentPurpose] = useState<'CLINICAL' | 'RESEARCH' | 'PUBLIC_HEALTH' | 'EMERGENCY'>('CLINICAL');
  const [consentDataTypes, setConsentDataTypes] = useState<string[]>(['PRESCRIPTION', 'LAB_REPORT']);
  const [consentDoctor, setConsentDoctor] = useState('Dr. Rajesh Nair');
  const [consentDurationDays, setConsentDurationDays] = useState('14');

  // Emergency override state
  const [emergencyOverrideActive, setEmergencyOverrideActive] = useState(false);

  const handleCreateContext = (e: React.FormEvent) => {
    e.preventDefault();
    const patientName = abhaPatients.find(p => p.patientUhid === newUhid)?.name || 'Walkin Patient';
    
    const newContext: CareContext = {
      id: `cc-${Date.now()}`,
      referenceNumber: `CC-${newVisitType}-${Math.floor(100000 + Math.random() * 900000)}`,
      patientUhid: newUhid,
      patientName,
      visitType: newVisitType,
      visitDate: new Date().toISOString().split('T')[0],
      diagnosis: newDiagnosis || 'General Health Checkup',
      practitionerName: newDoctor,
      hospitalName: newHospital,
      status: 'OPEN',
      documentsCount: 1
    };

    onAddCareContext(newContext);
    setShowAddContext(false);
    setNewDiagnosis('');
  };

  const handleCreateConsentRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const patientName = abhaPatients.find(p => p.patientUhid === consentPatientUhid)?.name || 'Rahul Sharma';
    const hospitalName = 'Metro Superspeciality Hospital';
    
    const permissionFrom = new Date().toISOString().split('T')[0];
    const permissionToDate = new Date();
    permissionToDate.setDate(permissionToDate.getDate() + parseInt(consentDurationDays));
    const permissionTo = permissionToDate.toISOString().split('T')[0];

    const expiryDateObj = new Date();
    expiryDateObj.setDate(expiryDateObj.getDate() + 30); // 30 day consent request expiry
    const expiryDate = expiryDateObj.toISOString().split('T')[0];

    const newRequest: ConsentRequest = {
      id: `con-${Date.now()}`,
      requestorName: 'Metro Superspeciality Hospital',
      patientName,
      patientUhid: consentPatientUhid,
      purpose: consentPurpose,
      status: 'REQUESTED',
      hospitalId: 'fac-1',
      doctorName: consentDoctor,
      dataTypes: consentDataTypes,
      accessMode: 'VIEW',
      permissionFrom,
      permissionTo,
      expiryDate,
      lastUpdated: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    onAddConsent(newRequest);
    setSelectedConsent(newRequest);
    setShowAddConsent(false);
  };

  const toggleDataType = (type: string) => {
    if (consentDataTypes.includes(type)) {
      setConsentDataTypes(consentDataTypes.filter(t => t !== type));
    } else {
      setConsentDataTypes([...consentDataTypes, type]);
    }
  };

  const triggerEmergencyOverride = () => {
    setEmergencyOverrideActive(true);
    setTimeout(() => {
      alert('CRITICAL EMERGENCY OVERRIDE TRIGGERED: Instant temporary access granted. Full cryptographically signed audit report dispatched to ABDM Gateway & NHA Compliance officer.');
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Tab select */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('CARE')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'CARE' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Care Context Management
        </button>
        <button
          onClick={() => setActiveTab('CONSENT')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'CONSENT' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Patient Controlled Consent Manager
        </button>
      </div>

      {activeTab === 'CARE' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Care context creation form */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-5 flex flex-col justify-between h-[520px] shadow-lg">
            <div className="space-y-4">
              <div className="border-b border-teal-500/20 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">Clinical Encounter Context</h3>
                  <p className="text-[9px] text-teal-300/80">Attach diagnosis metadata to ABDM patient history</p>
                </div>
                <Heart className="h-4 w-4 text-rose-400" />
              </div>

              <form onSubmit={handleCreateContext} className="space-y-3.5">
                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Select Patient (ABHA Registered)</label>
                  <select
                    value={newUhid}
                    onChange={e => setNewUhid(e.target.value)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400"
                  >
                    {abhaPatients.map(p => (
                      <option key={p.id} value={p.patientUhid}>{p.name} ({p.patientUhid})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Encounter Type</label>
                  <select
                    value={newVisitType}
                    onChange={e => setNewVisitType(e.target.value as any)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-sans"
                  >
                    <option value="OPD">OPD Visit (Outpatient)</option>
                    <option value="IPD">IPD Admission (Inpatient)</option>
                    <option value="EMERGENCY">Emergency Room Admission</option>
                    <option value="LAB">Laboratory Diagnostic Test</option>
                    <option value="RADIOLOGY">Radiology Imaging Scan</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Primary Clinical Diagnosis / Purpose</label>
                  <input
                    type="text"
                    required
                    value={newDiagnosis}
                    onChange={e => setNewDiagnosis(e.target.value)}
                    placeholder="e.g. Chronic Asthma exacerbation"
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Attending Clinician</label>
                  <input
                    type="text"
                    value={newDoctor}
                    onChange={e => setNewDoctor(e.target.value)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400"
                  />
                </div>
              </form>
            </div>

            <button
              onClick={handleCreateContext}
              className="w-full bg-teal-650 hover:bg-teal-600 text-white font-semibold text-xs py-2 rounded-lg transition-colors mt-4"
            >
              Generate Care Context Node
            </button>
          </div>

          {/* Care contexts list */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="border-b border-slate-800 pb-3 mb-4 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Active Care Context Map</h3>
                <p className="text-xs text-slate-500 mt-0.5">Every clinical interaction mapped as a cryptographic child entity.</p>
              </div>
              <span className="text-xs text-slate-400 font-mono">Total Encounters: {careContexts.length}</span>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar">
              {careContexts.map(cc => (
                <div key={cc.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 hover:border-slate-800 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-200">{cc.patientName}</span>
                      <span className="text-[9px] bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded font-mono border border-slate-800">
                        {cc.visitType}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{cc.referenceNumber}</span>
                    </div>

                    <p className="text-xs text-indigo-400 font-semibold font-mono">{cc.diagnosis}</p>
                    
                    <div className="flex flex-wrap gap-4 text-[10px] text-slate-500 font-mono">
                      <span>Doctor: <strong className="text-slate-400">{cc.practitionerName}</strong></span>
                      <span>Facility: <strong className="text-slate-400">{cc.hospitalName}</strong></span>
                      <span>Date: <strong className="text-slate-400">{cc.visitDate}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      cc.status === 'LINKED' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/10' : 
                      cc.status === 'OPEN' ? 'bg-indigo-950 text-indigo-400 border border-indigo-500/10' : 
                      'bg-slate-900 text-slate-400'
                    }`}>
                      {cc.status}
                    </span>

                    {cc.status === 'OPEN' ? (
                      <button
                        onClick={() => onUpdateCareContextStatus(cc.id, 'LINKED')}
                        className="text-[10px] font-semibold bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded transition-colors"
                      >
                        Publish & Link Link
                      </button>
                    ) : (
                      <button
                        onClick={() => onUpdateCareContextStatus(cc.id, 'OPEN')}
                        className="text-[10px] font-semibold bg-slate-900 hover:bg-slate-800 text-slate-400 px-2.5 py-1 rounded border border-slate-800 transition-colors"
                      >
                        Unlink Node
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Consent Management Tab */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Consent Requests */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-4 flex flex-col h-[550px] shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">Consent Registries</h3>
                <p className="text-[9px] text-teal-300/80">Patient-Controlled access maps</p>
              </div>
              <button
                onClick={() => setShowAddConsent(!showAddConsent)}
                className="flex items-center gap-1 bg-teal-650 hover:bg-teal-600 text-white text-[11px] px-2.5 py-1 rounded transition-colors font-semibold"
              >
                <Plus className="h-3 w-3 text-teal-200" />
                Request Consent
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              {consents.map(con => (
                <div
                  key={con.id}
                  onClick={() => { setSelectedConsent(con); setShowAddConsent(false); }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedConsent?.id === con.id && !showAddConsent
                      ? 'border-teal-300 bg-teal-950/40 shadow-inner' 
                      : 'border-teal-500/10 hover:bg-black/30 bg-black/15'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-teal-100">{con.patientName}</h4>
                    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border ${
                      con.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                      con.status === 'REQUESTED' ? 'bg-teal-500/10 text-teal-300 border-teal-500/20' : 
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {con.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-teal-300/80 mt-1 font-mono">Purpose: {con.purpose}</p>
                  <div className="flex justify-between text-[9px] text-teal-300/50 mt-2 font-mono">
                    <span>by: {con.requestorName}</span>
                    <span>{con.expiryDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Consent Detail & Granular toggles or request builder */}
          <div className="lg:col-span-2">
            {showAddConsent ? (
              <form onSubmit={handleCreateConsentRequest} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-semibold text-slate-200">Dispatch New Consent Request</h3>
                  <p className="text-xs text-slate-500 mt-0.5">The patient will receive a notification in their PHR app to authorize.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Target Patient UHID</label>
                    <select
                      value={consentPatientUhid}
                      onChange={e => setConsentPatientUhid(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    >
                      {abhaPatients.map(p => (
                        <option key={p.id} value={p.patientUhid}>{p.name} ({p.patientUhid})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Access Purpose</label>
                    <select
                      value={consentPurpose}
                      onChange={e => setConsentPurpose(e.target.value as any)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    >
                      <option value="CLINICAL">Clinical Care & Treatment</option>
                      <option value="RESEARCH">Medical Research</option>
                      <option value="PUBLIC_HEALTH">Public Health Tracking</option>
                      <option value="EMERGENCY">Emergency Critical Bypass</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Authorized Medical Officer</label>
                    <input
                      type="text"
                      required
                      value={consentDoctor}
                      onChange={e => setConsentDoctor(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Requested Data Span (Days)</label>
                    <select
                      value={consentDurationDays}
                      onChange={e => setConsentDurationDays(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    >
                      <option value="7">7 Days Access</option>
                      <option value="14">14 Days Access</option>
                      <option value="30">30 Days Access</option>
                      <option value="365">1 Year Access</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1.5">Granular Record Categories</label>
                    <div className="flex flex-wrap gap-2">
                      {['PRESCRIPTION', 'LAB_REPORT', 'DISCHARGE_SUMMARY', 'RADIOLOGY_REPORT'].map(type => (
                        <button
                          type="button"
                          key={type}
                          onClick={() => toggleDataType(type)}
                          className={`text-[10px] px-3 py-1.5 rounded-lg border font-mono font-medium transition-colors ${
                            consentDataTypes.includes(type)
                              ? 'bg-indigo-600 border-indigo-500 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddConsent(false)}
                    className="bg-slate-950 hover:bg-slate-800 text-xs text-slate-400 px-4 py-2 rounded border border-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-5 py-2 rounded font-semibold"
                  >
                    Initiate Request Request
                  </button>
                </div>
              </form>
            ) : selectedConsent ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-4 gap-4">
                  <div>
                    <div className="flex items-center gap-1 text-[10px] font-mono text-indigo-400 uppercase tracking-wider">
                      <Lock className="h-3 w-3" />
                      Patient Authorization Lock
                    </div>
                    <h2 className="text-base font-bold text-slate-100 mt-1">Consent to {selectedConsent.requestorName}</h2>
                    <p className="text-xs text-slate-400 mt-0.5 font-mono">Patient: {selectedConsent.patientName} ({selectedConsent.patientUhid})</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs px-2.5 py-1 rounded font-mono border ${
                      selectedConsent.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                      selectedConsent.status === 'REQUESTED' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {selectedConsent.status}
                    </span>
                  </div>
                </div>

                {/* Split detail */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Scope description */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Access Rules Scope</h4>
                      <div className="space-y-1.5 text-xs font-mono">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Access Purpose:</span>
                          <span className="text-slate-200 text-indigo-400 font-semibold">{selectedConsent.purpose}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Authorized Doctor:</span>
                          <span className="text-slate-200">{selectedConsent.doctorName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Access Span:</span>
                          <span className="text-slate-200 text-slate-300 font-semibold">{selectedConsent.permissionFrom} to {selectedConsent.permissionTo}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Consent Request Expiry:</span>
                          <span className="text-slate-200">{selectedConsent.expiryDate}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Granular Approved Categories</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedConsent.dataTypes.map((dt, i) => (
                          <span key={i} className="text-[9px] font-mono bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/10 flex items-center gap-1 font-bold">
                            <Check className="h-3 w-3 text-emerald-400" />
                            {dt}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      {selectedConsent.status === 'REQUESTED' && (
                        <>
                          <button
                            onClick={() => onUpdateConsentStatus(selectedConsent.id, 'APPROVED')}
                            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-2 rounded-lg font-semibold flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <FileCheck className="h-4 w-4" />
                            Approve Access
                          </button>
                          <button
                            onClick={() => onUpdateConsentStatus(selectedConsent.id, 'REJECTED')}
                            className="bg-slate-950 hover:bg-slate-800 text-slate-400 border border-slate-800 text-xs px-4 py-2 rounded-lg font-semibold flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <X className="h-4 w-4" />
                            Reject
                          </button>
                        </>
                      )}

                      {selectedConsent.status === 'APPROVED' && (
                        <button
                          onClick={() => onUpdateConsentStatus(selectedConsent.id, 'WITHDRAWN')}
                          className="w-full bg-red-950/20 hover:bg-red-900/30 text-red-400 border border-red-500/10 text-xs py-2 rounded-lg font-semibold flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Lock className="h-4 w-4" />
                          Revoke / Withdraw Consent
                        </button>
                      )}
                    </div>
                  </div>

                  {/* QR / Emergency override panel */}
                  <div className="space-y-4">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center text-center">
                      <QrCode className="h-6 w-6 text-indigo-400" />
                      <h4 className="text-xs font-bold text-slate-200 mt-2">National Consent Artifact</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">Cryptographically signed digital artifact (XML/JSON format) stored at gateway.</p>
                      
                      <div className="bg-white p-1.5 rounded mt-3">
                        <QrCode className="h-20 w-20 text-black" />
                      </div>
                    </div>

                    {/* RED EMERGENCY TRIGGER BUTTON */}
                    <div className="bg-red-950/10 border border-red-500/20 p-4 rounded-xl space-y-2.5">
                      <div className="flex gap-2 items-start">
                        <AlertOctagon className="h-5 w-5 text-red-500 shrink-0" />
                        <div>
                          <h4 className="text-xs font-bold text-red-400">ABDM Emergency Overrides</h4>
                          <p className="text-[10px] text-red-400/80 mt-0.5">
                            Required when a patient is unable to authorize consent (e.g. ICU/ER) but records must be fetched instantly.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={triggerEmergencyOverride}
                        className={`w-full text-xs font-semibold py-2 rounded-lg transition-all ${
                          emergencyOverrideActive 
                            ? 'bg-red-950 border border-red-500 text-red-400 cursor-not-allowed animate-pulse' 
                            : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-900/30'
                        }`}
                      >
                        {emergencyOverrideActive ? '🚨 OVERRIDE AUDITED & ACTIVE' : '⚠️ Trigger Emergency Override'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-500 text-xs">
                Select a consent registry request to inspect and approve.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
