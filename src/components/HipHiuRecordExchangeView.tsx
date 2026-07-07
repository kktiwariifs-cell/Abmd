import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Network, 
  Layers, 
  Upload, 
  FileText, 
  ShieldCheck, 
  Cpu, 
  Key, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle, 
  FileCheck, 
  Calendar, 
  Lock, 
  Eye, 
  Download, 
  Printer 
} from 'lucide-react';
import { ClinicalDocument, ConsentRequest } from '../types';

interface HipHiuRecordExchangeViewProps {
  documents: ClinicalDocument[];
  consents: ConsentRequest[];
  onUploadDocument: (doc: ClinicalDocument) => void;
}

export default function HipHiuRecordExchangeView({
  documents,
  consents,
  onUploadDocument
}: HipHiuRecordExchangeViewProps) {
  const [activeTab, setActiveTab] = useState<'HIU' | 'HIP' | 'DOCS'>('HIU');

  // HIU Clinical Timeline states
  const [selectedConsentId, setSelectedConsentId] = useState<string>(
    consents.find(c => c.status === 'APPROVED')?.id || ''
  );
  const [selectedDocForPreview, setSelectedDocForPreview] = useState<ClinicalDocument | null>(documents[0]);
  const [decryptedState, setDecryptedState] = useState<boolean>(true);

  // HIP Simulator states
  const [hipStep, setHipStep] = useState<1 | 2 | 3 | 4>(1); // 1: Receive Fetch, 2: Bundle, 3: Encrypt, 4: Transmit/Success
  const [bundleSize, setBundleSize] = useState('0 KB');
  const [aesKey, setAesKey] = useState('');

  // Clinical Document Manager states
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadDocType, setUploadDocType] = useState<ClinicalDocument['type']>('PRESCRIPTION');
  const [uploadPatientUhid, setUploadPatientUhid] = useState('UHID-2026-0012');
  const [uploadDoctorName, setUploadDoctorName] = useState('Dr. Neha Patel');

  const activeConsent = consents.find(c => c.id === selectedConsentId);
  const filteredDocs = documents.filter(doc => 
    activeConsent ? doc.patientUhid === activeConsent.patientUhid : true
  );

  // Simulate HIP Encryption Progress
  const runHipPipeline = () => {
    setHipStep(2); // Packaging FHIR Bundle
    setBundleSize('12.4 KB');
    
    setTimeout(() => {
      setHipStep(3); // Key Exchange & Encrypting
      setAesKey('0x8F9C...12A3 (AES-256 GCM)');
      
      setTimeout(() => {
        setHipStep(4); // Dispatched with Acknowledge
      }, 1500);
    }, 1500);
  };

  // Simulate Document Upload & Auto-cryptography
  const handleUploadDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFileName) return;

    // Generate SHA-256 mock hash
    const randHash = Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    
    const patientName = uploadPatientUhid === 'UHID-2026-0012' ? 'Rahul Sharma' : 'Priya Gopal';

    const newDoc: ClinicalDocument = {
      id: `doc-file-${Date.now()}`,
      type: uploadDocType,
      patientName,
      patientUhid: uploadPatientUhid,
      doctorName: uploadDoctorName,
      date: new Date().toISOString().split('T')[0],
      fileName: uploadFileName.endsWith('.pdf') ? uploadFileName : `${uploadFileName}.pdf`,
      fileSize: `${Math.floor(100 + Math.random() * 800)} KB`,
      hash: randHash,
      digitalSigned: true,
      fhirMapped: true
    };

    onUploadDocument(newDoc);
    setSelectedDocForPreview(newDoc);
    setUploadFileName('');
    alert('Clinical PDF uploaded. System automatically mapped metadata, generated SHA-256 content checksum, and applied Practitioner HSM-based digital signature.');
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('HIU')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'HIU' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          HIU Clinical Viewer & Timeline
        </button>
        <button
          onClick={() => setActiveTab('HIP')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'HIP' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          HIP Encrypted Pipeline Simulator
        </button>
        <button
          onClick={() => setActiveTab('DOCS')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'DOCS' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Clinical Document Manager (Vault)
        </button>
      </div>

      {activeTab === 'HIU' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: Approved Consent Selector */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-4 flex flex-col h-[520px] shadow-lg">
            <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider mb-3">Approved Access Consent Grants</h3>
            
            <div className="space-y-2 mb-4 font-sans">
              <label className="text-[10px] text-teal-300/80 block font-semibold">Select Active Patient Consent to Decrypt Records</label>
              <select
                value={selectedConsentId}
                onChange={e => setSelectedConsentId(e.target.value)}
                className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400"
              >
                <option value="">-- Select Consent --</option>
                {consents.filter(c => c.status === 'APPROVED').map(c => (
                  <option key={c.id} value={c.id}>{c.patientName} ({c.requestorName})</option>
                ))}
              </select>
            </div>

            {/* Document checklist under this patient */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              <h4 className="text-[10px] font-bold text-teal-300/80 uppercase tracking-wider mb-2">Available Decrypted Records</h4>
              {filteredDocs.length === 0 ? (
                <div className="text-center py-10 text-teal-300/50 text-xs italic">No clinical files available under selected consent scope.</div>
              ) : (
                filteredDocs.map(doc => (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDocForPreview(doc)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedDocForPreview?.id === doc.id
                        ? 'border-teal-300 bg-teal-950/40 shadow-inner' 
                        : 'border-teal-500/10 hover:bg-black/30 bg-black/15'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-teal-100 truncate max-w-[140px]">{doc.fileName}</h4>
                      <span className="text-[9px] bg-teal-500/10 text-teal-300 px-1.5 py-0.5 rounded font-mono">
                        {doc.type}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-teal-300/55 mt-2 font-mono">
                      <span>{doc.date}</span>
                      <span>{doc.fileSize}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right panel: Timeline & Document Viewer */}
          <div className="lg:col-span-2 space-y-4">
            {activeConsent ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-200">HIU Clinical Records Timeline</h3>
                    <p className="text-xs text-slate-500 font-mono">Patient: {activeConsent.patientName} | Consent ID: {activeConsent.id}</p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-emerald-950/25 text-emerald-400 px-2.5 py-1 rounded border border-emerald-500/20 text-xs font-mono">
                    <Lock className="h-3.5 w-3.5" />
                    AES-256 Decrypted
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Timeline Map */}
                  <div className="relative border-l border-slate-800 pl-4 space-y-6">
                    {filteredDocs.map((doc, idx) => (
                      <div key={doc.id} className="relative group">
                        {/* Bullet */}
                        <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-indigo-500 border border-slate-900 group-hover:bg-indigo-400 transition-colors" />
                        
                        <div className="space-y-1">
                          <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {doc.date}
                          </span>
                          <h4 className="text-xs font-bold text-slate-200 leading-tight group-hover:text-indigo-400 cursor-pointer" onClick={() => setSelectedDocForPreview(doc)}>
                            {doc.type.replace('_', ' ')}: {doc.fileName}
                          </h4>
                          <p className="text-[10px] text-slate-500">Authorized by practitioner: <strong className="text-slate-400 font-mono">{doc.doctorName}</strong></p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Document metadata & Cryptographic Validation details */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
                    {selectedDocForPreview ? (
                      <div className="space-y-4">
                        <div className="border-b border-slate-800/80 pb-2 flex justify-between items-start">
                          <span className="text-[10px] bg-indigo-950 text-indigo-400 px-2 py-0.5 rounded font-mono font-bold tracking-wider">{selectedDocForPreview.type}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{selectedDocForPreview.fileSize}</span>
                        </div>

                        <div className="space-y-1.5 text-xs font-mono">
                          <p className="text-[11px] text-slate-400">File: <strong className="text-slate-200">{selectedDocForPreview.fileName}</strong></p>
                          <p className="text-[11px] text-slate-400">Patient: <strong className="text-slate-200">{selectedDocForPreview.patientName}</strong></p>
                          <p className="text-[11px] text-slate-400">Doctor: <strong className="text-slate-200">{selectedDocForPreview.doctorName}</strong></p>
                          <p className="text-[11px] text-slate-400">Date Mapped: <strong className="text-slate-200">{selectedDocForPreview.date}</strong></p>
                        </div>

                        <div className="space-y-2">
                          <h5 className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">SHA-256 Content Checksum</h5>
                          <div className="p-2 bg-slate-900 rounded border border-slate-800 text-[9px] font-mono text-slate-300 break-all leading-relaxed select-all">
                            {selectedDocForPreview.hash}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono bg-emerald-950/20 p-2 rounded border border-emerald-500/10 font-bold">
                          <ShieldCheck className="h-4 w-4" />
                          Digitally Signed & Validated
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => alert(`Printing record: ${selectedDocForPreview.fileName}`)}
                            className="flex-1 flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-[10px] font-mono font-bold text-slate-300 py-1.5 rounded border border-slate-800 transition-colors"
                          >
                            <Printer className="h-3.5 w-3.5" />
                            Print Record
                          </button>
                          <button
                            onClick={() => alert(`Downloaded file: ${selectedDocForPreview.fileName}`)}
                            className="flex-1 flex items-center justify-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-mono font-bold text-white py-1.5 rounded-lg transition-colors"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download Card
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-20 text-slate-500 text-xs italic">
                        Select a record from timeline to run digital signature checks.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-500 text-xs">
                An approved access consent grant is required to fetch and view decrypted medical records from the health network.
              </div>
            )}
          </div>
        </div>
      ) : activeTab === 'HIP' ? (
        /* HIP Encrypted Pipeline Simulator Tab */
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-sm font-semibold text-slate-200">ABDM Outgoing Encryption Pipeline (HIP Node)</h3>
            <p className="text-xs text-slate-500 mt-1">
              Demonstrates real-time Diffie-Hellman key exchanges (ECDH), cryptographic bundling, and secure AES-256 GCM block delivery as data provider.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: 1, label: '1. Receive Fetch request', desc: 'ABDM Gate handshakes & tokens' },
              { step: 2, label: '2. Bundle FHIR Resource', desc: 'Convert legacy XML/HL7 to JSON' },
              { step: 3, label: '3. ECDH Encryption', desc: 'Perform block-level GCM ciphering' },
              { step: 4, label: '4. Node Deliver & Ack', desc: 'Broadcast payload, verify hash' }
            ].map(item => (
              <div 
                key={item.step}
                className={`p-4 rounded-xl border flex flex-col justify-between h-[110px] ${
                  hipStep === item.step 
                    ? 'border-indigo-500 bg-indigo-950/20' 
                    : hipStep > item.step 
                      ? 'border-emerald-500/30 bg-emerald-950/10' 
                      : 'border-slate-800 bg-slate-950/40'
                }`}
              >
                <div>
                  <h4 className="text-xs font-bold text-slate-200">{item.label}</h4>
                  <p className="text-[10px] text-slate-500 mt-1 leading-tight">{item.desc}</p>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono">
                  {hipStep > item.step ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Passed
                    </span>
                  ) : hipStep === item.step ? (
                    <span className="text-indigo-400 font-bold animate-pulse">Running...</span>
                  ) : (
                    <span className="text-slate-600">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-300">Run Interactive Transmission Simulation</h4>
              <p className="text-[10px] text-slate-500">Initiates the cryptographic processing flow on 3 raw medical files.</p>
              
              {hipStep > 1 && (
                <div className="pt-2 text-[10px] font-mono text-indigo-400 space-y-1">
                  <div>[BUNDLE_ENGINE] Configured total size: <strong className="text-slate-300">{bundleSize}</strong></div>
                  {hipStep >= 3 && <div>[ECDH_EXCHANGE] Computed temporal session secret: <strong className="text-slate-300">{aesKey}</strong></div>}
                  {hipStep === 4 && <div className="text-emerald-400">[GATEWAY] Payload delivered successfully. Receipt reference: ACK-ABDM-834920</div>}
                </div>
              )}
            </div>

            <button
              onClick={runHipPipeline}
              disabled={hipStep > 1 && hipStep < 4}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors shrink-0"
            >
              {hipStep === 4 ? 'Re-run Pipeline Simulator' : 'Trigger Encrypt & Send Response'}
            </button>
          </div>
        </div>
      ) : (
        /* Clinical Document Manager (Vault) Tab */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Document Uploader */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-5 flex flex-col justify-between h-[450px] shadow-lg">
            <div className="space-y-4">
              <div className="border-b border-teal-500/20 pb-3 flex justify-between items-center">
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">Clinical PDF Vault Uploader</h3>
                <Upload className="h-4 w-4 text-teal-300" />
              </div>

              <form onSubmit={handleUploadDoc} className="space-y-3.5">
                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Target Patient</label>
                  <select
                    value={uploadPatientUhid}
                    onChange={e => setUploadPatientUhid(e.target.value)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-sans"
                  >
                    <option value="UHID-2026-0012">Rahul Sharma (UHID-2026-0012)</option>
                    <option value="UHID-2026-0045">Priya Gopal (UHID-2026-0045)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Document Category</label>
                  <select
                    value={uploadDocType}
                    onChange={e => setUploadDocType(e.target.value as any)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-sans"
                  >
                    <option value="PRESCRIPTION">E-Prescription</option>
                    <option value="LAB_REPORT">Pathology Lab Report</option>
                    <option value="DISCHARGE_SUMMARY">Discharge Summary Card</option>
                    <option value="RADIOLOGY_REPORT">X-Ray / MRI Scan Report</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Signed Doctor (HPR Practitioner)</label>
                  <input
                    type="text"
                    required
                    value={uploadDoctorName}
                    onChange={e => setUploadDoctorName(e.target.value)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/85 block mb-1">Simulated File Name</label>
                  <input
                    type="text"
                    required
                    value={uploadFileName}
                    onChange={e => setUploadFileName(e.target.value)}
                    placeholder="e.g. cardiac_ecg_july"
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
                  />
                </div>
              </form>
            </div>

            <button
              onClick={handleUploadDoc}
              className="w-full bg-teal-650 hover:bg-teal-600 text-white font-semibold text-xs py-2 rounded-lg transition-colors mt-4"
            >
              Sign & Upload Document to Node
            </button>
          </div>

          {/* Right: Connected Vault Explorer */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
            <div className="border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-sm font-semibold text-slate-200">Local Node Document Vault</h3>
              <p className="text-xs text-slate-500 mt-0.5">Secure clinical archives mapped to ABDM-compliant signatures & FHIR translators.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
              {documents.map(doc => (
                <div key={doc.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between gap-3 h-[180px]">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] bg-slate-900 text-slate-300 border border-slate-800 px-2 py-0.5 rounded font-mono uppercase font-bold">{doc.type}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{doc.fileSize}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-200 mt-2 truncate">{doc.fileName}</h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Patient: {doc.patientName}</p>
                  </div>

                  <div className="border-t border-slate-800/60 pt-2 flex justify-between items-center text-[9px] font-mono">
                    <span className="text-slate-500">Signed by: {doc.doctorName}</span>
                    <span className="text-emerald-400 flex items-center gap-0.5 font-bold">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      HASH VALID
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
