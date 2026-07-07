import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Search, 
  UserPlus, 
  ShieldCheck, 
  QrCode, 
  Download, 
  FileCheck, 
  Trash2, 
  RefreshCw, 
  AlertTriangle, 
  Layers, 
  Check, 
  Info, 
  Link, 
  Unlink 
} from 'lucide-react';
import { ABHAPatient, PatientIdentity } from '../types';

interface AbhaAndPatientViewProps {
  patients: PatientIdentity[];
  abhaPatients: ABHAPatient[];
  onAddAbha: (patient: ABHAPatient) => void;
  onUpdateAbhaStatus: (id: string, status: 'ACTIVE' | 'DEACTIVATED' | 'MERGED') => void;
  onMergePatients: (p1Id: string, p2Id: string) => void;
}

export default function AbhaAndPatientView({
  patients,
  abhaPatients,
  onAddAbha,
  onUpdateAbhaStatus,
  onMergePatients
}: AbhaAndPatientViewProps) {
  const [activeTab, setActiveTab] = useState<'ABHA' | 'MPI'>('ABHA');

  // ABHA states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAbha, setSelectedAbha] = useState<ABHAPatient | null>(abhaPatients[0]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creationStep, setCreationStep] = useState<1 | 2 | 3>(1); // 1: Info, 2: OTP, 3: Success

  // New ABHA Form inputs
  const [newAbhaName, setNewAbhaName] = useState('');
  const [newAbhaMobile, setNewAbhaMobile] = useState('');
  const [newAbhaAadhaar, setNewAbhaAadhaar] = useState('');
  const [newAbhaAddress, setNewAbhaAddress] = useState('');
  const [newAbhaGender, setNewAbhaGender] = useState<'M' | 'F' | 'O'>('M');
  const [newAbhaDob, setNewAbhaDob] = useState('1990-01-01');
  const [newAbhaState, setNewAbhaState] = useState('Delhi');
  const [newAbhaDistrict, setNewAbhaDistrict] = useState('South West Delhi');
  const [newAbhaPin, setNewAbhaPin] = useState('110075');
  const [otpValue, setOtpValue] = useState('');

  // MPI states
  const [mpiSearch, setMpiSearch] = useState('');
  const [selectedMpi, setSelectedMpi] = useState<PatientIdentity | null>(patients[0]);
  const [mergeConfirmIds, setMergeConfirmIds] = useState<{ p1: string; p2: string } | null>(null);

  // Filtered lists
  const filteredAbha = abhaPatients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.abhaNumber.includes(searchQuery) ||
    p.abhaAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.patientUhid.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMpi = patients.filter(p => 
    p.name.toLowerCase().includes(mpiSearch.toLowerCase()) ||
    p.uhid.toLowerCase().includes(mpiSearch.toLowerCase()) ||
    p.mobile.includes(mpiSearch)
  );

  // Handle simulated ABHA creation
  const handleCreateAbha = () => {
    if (!newAbhaName || !newAbhaMobile || !newAbhaAadhaar) {
      alert('Please fill in Name, Mobile, and Aadhaar to proceed.');
      return;
    }
    setCreationStep(2); // Go to OTP screen
  };

  const handleVerifyOtp = () => {
    if (otpValue.length < 4) {
      alert('Enter a valid 4-digit simulation OTP (e.g., 1234)');
      return;
    }
    
    // Generate simulated ABHA values
    const randPart = Math.floor(1000 + Math.random() * 9000);
    const abhaNum = `82-1092-${randPart}-${Math.floor(1000 + Math.random() * 9000)}`;
    const abhaAddress = `${newAbhaName.toLowerCase().replace(/\s+/g, '')}@ndhm`;
    const uhid = `UHID-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newPatient: ABHAPatient = {
      id: `abha-${Date.now()}`,
      abhaNumber: abhaNum,
      abhaAddress,
      patientUhid: uhid,
      name: newAbhaName,
      mobile: newAbhaMobile,
      email: `${newAbhaName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      gender: newAbhaGender,
      dob: newAbhaDob,
      address: newAbhaAddress || 'Main Street, Block B',
      state: newAbhaState,
      district: newAbhaDistrict,
      pinCode: newAbhaPin,
      status: 'ACTIVE',
      verificationMethod: 'AADHAAR',
      createdBy: 'Frontdesk Registrar',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };

    onAddAbha(newPatient);
    setSelectedAbha(newPatient);
    setCreationStep(3); // Go to Success
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    setCreationStep(1);
    // Reset forms
    setNewAbhaName('');
    setNewAbhaMobile('');
    setNewAbhaAadhaar('');
    setNewAbhaAddress('');
    setOtpValue('');
  };

  return (
    <div className="space-y-6">
      {/* Tab Selectors */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('ABHA')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'ABHA' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          ABHA Management (Milestone 1)
        </button>
        <button
          onClick={() => setActiveTab('MPI')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'MPI' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Master Patient Index & Identity matching
        </button>
      </div>

      {activeTab === 'ABHA' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: ABHA List */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-4 flex flex-col h-[600px] shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">Patient ABHA Mappings</h3>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-1.5 bg-teal-650 hover:bg-teal-600 text-white text-xs px-2.5 py-1.5 rounded-lg font-semibold transition-colors"
              >
                <UserPlus className="h-3.5 w-3.5 text-teal-200" />
                Create ABHA
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search Name, ABHA Address..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 text-teal-50 text-xs pl-9 pr-4 py-2 rounded-lg border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
              />
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar font-sans">
              {filteredAbha.length === 0 ? (
                <div className="text-center py-10 text-teal-400/60 text-xs">No records found</div>
              ) : (
                filteredAbha.map(p => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedAbha(p)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedAbha?.id === p.id 
                        ? 'border-teal-300 bg-teal-950/40 shadow-inner' 
                        : 'border-teal-500/10 hover:bg-black/30 bg-black/15'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-semibold text-slate-200">{p.name}</h4>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono ${
                        p.status === 'ACTIVE' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}>
                        {p.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 font-mono">{p.abhaAddress}</p>
                    <div className="flex justify-between text-[9px] text-slate-500 mt-2 font-mono">
                      <span>UHID: {p.patientUhid}</span>
                      <span>{p.verificationMethod} Verified</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right panel: Selected ABHA Detail */}
          <div className="lg:col-span-2 space-y-4">
            {selectedAbha ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative">
                <div className="flex justify-between items-start border-b border-slate-800 pb-4 mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-100">{selectedAbha.name}</h2>
                    <p className="text-xs text-indigo-400 font-mono mt-0.5">{selectedAbha.abhaAddress}</p>
                  </div>
                  <div className="flex gap-2">
                    {selectedAbha.status === 'ACTIVE' ? (
                      <button
                        onClick={() => onUpdateAbhaStatus(selectedAbha.id, 'DEACTIVATED')}
                        className="flex items-center gap-1 bg-red-950/20 hover:bg-red-900/30 text-red-400 text-xs px-2.5 py-1.5 rounded-lg border border-red-500/10 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Deactivate Mapping
                      </button>
                    ) : (
                      <button
                        onClick={() => onUpdateAbhaStatus(selectedAbha.id, 'ACTIVE')}
                        className="flex items-center gap-1 bg-emerald-950/20 hover:bg-emerald-900/30 text-emerald-400 text-xs px-2.5 py-1.5 rounded-lg border border-emerald-500/10 transition-colors"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Activate Mapping
                      </button>
                    )}
                  </div>
                </div>

                {/* Grid Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Info table */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Demographic Information</h3>
                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">ABHA Number</span>
                        <span className="text-slate-200">{selectedAbha.abhaNumber}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">Patient UHID</span>
                        <span className="text-slate-200">{selectedAbha.patientUhid}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">Mobile</span>
                        <span className="text-slate-200">{selectedAbha.mobile}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">Email</span>
                        <span className="text-slate-200 truncate max-w-[200px]">{selectedAbha.email}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">Gender / DOB</span>
                        <span className="text-slate-200">{selectedAbha.gender === 'M' ? 'Male' : selectedAbha.gender === 'F' ? 'Female' : 'Other'} / {selectedAbha.dob}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">State / District</span>
                        <span className="text-slate-200">{selectedAbha.state} / {selectedAbha.district}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-800/50">
                        <span className="text-slate-500">PIN Code</span>
                        <span className="text-slate-200">{selectedAbha.pinCode}</span>
                      </div>
                    </div>
                  </div>

                  {/* ABHA Digital Card Preview */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between h-[280px]">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-indigo-400" />
                        <span className="text-[10px] font-bold tracking-wider text-slate-300 font-mono">NDHM NATIONAL HEALTH ID</span>
                      </div>
                      <span className="text-[9px] bg-indigo-950 text-indigo-400 px-1.5 py-0.5 rounded-full font-mono font-semibold">SANDBOX</span>
                    </div>

                    <div className="flex gap-4 my-3 items-center">
                      <div className="bg-slate-900 border border-slate-800 p-2 rounded-lg flex items-center justify-center shrink-0">
                        {/* Mock QR Code */}
                        <div className="h-20 w-20 flex flex-col items-center justify-center bg-white p-1 rounded">
                          <QrCode className="h-16 w-16 text-black" />
                        </div>
                      </div>

                      <div className="space-y-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-100 leading-tight truncate">{selectedAbha.name}</p>
                        <p className="text-[11px] font-mono text-indigo-400">{selectedAbha.abhaAddress}</p>
                        <p className="text-[10px] font-mono text-slate-400 mt-1">No: {selectedAbha.abhaNumber}</p>
                        <p className="text-[9px] text-slate-500 font-mono">DOB: {selectedAbha.dob}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-800/60">
                      <button
                        onClick={() => alert('Downloaded PDF ABHA Card')}
                        className="flex-1 flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-[10px] font-medium py-1.5 rounded border border-slate-800 text-slate-300 transition-colors"
                      >
                        <Download className="h-3 w-3" />
                        ABHA PDF
                      </button>
                      <button
                        onClick={() => alert('Downloaded High-Res QR Certificate')}
                        className="flex-1 flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-[10px] font-medium py-1.5 rounded border border-slate-800 text-slate-300 transition-colors"
                      >
                        <QrCode className="h-3 w-3" />
                        QR Image
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-slate-950/60 rounded-lg border border-slate-800/40 flex justify-between items-center text-[11px] text-slate-500">
                  <span>Linked by: <strong className="text-slate-400">{selectedAbha.createdBy}</strong></span>
                  <span>Timestamp: <strong className="text-slate-400">{selectedAbha.timestamp}</strong></span>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-500 text-xs">
                Select an ABHA patient record to inspect metrics, profiles, and download credentials.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* MPI (Master Patient Index) Tab */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left panel: Patient List */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-4 flex flex-col h-[600px] shadow-lg">
            <div className="mb-4">
              <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider mb-1">Master Patient Index</h3>
              <p className="text-[10px] text-teal-200/60">Dynamic cross-hospital duplicate and matching score verification.</p>
            </div>

            {/* Search */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search UHID, Mobile, Name..."
                value={mpiSearch}
                onChange={e => setMpiSearch(e.target.value)}
                className="w-full bg-black/40 text-teal-50 text-xs pl-9 pr-4 py-2 rounded-lg border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
              />
            </div>

            {/* MPI List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              {filteredMpi.map(p => (
                <div
                  key={p.id}
                  onClick={() => setSelectedMpi(p)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedMpi?.id === p.id 
                      ? 'border-teal-300 bg-teal-950/40 shadow-inner' 
                      : 'border-teal-500/10 hover:bg-black/30 bg-black/15'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-teal-100">{p.name}</h4>
                    {p.isDuplicate && (
                      <span className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/25 px-1.5 py-0.5 rounded font-mono">
                        Duplicate Warn
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-teal-350/80 mt-1 font-mono">
                    <span>{p.uhid}</span>
                    <span className="text-teal-300">Score: {p.matchingScore ?? 100}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Duplicate detection & Merging controls */}
          <div className="lg:col-span-2 space-y-4">
            {selectedMpi ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="border-b border-slate-800 pb-4 mb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-indigo-400 font-mono tracking-wider">MPI HEALTH RECORD MATCH</span>
                      <h2 className="text-lg font-bold text-slate-100">{selectedMpi.name}</h2>
                    </div>
                    <span className="text-xs bg-slate-950 px-2.5 py-1 rounded-md text-slate-400 border border-slate-800 font-mono">
                      UHID: {selectedMpi.uhid}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Demographic Grid */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Demographic Matching Details</h3>
                    <div className="space-y-1.5 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-500">DOB:</span>
                        <span className="text-slate-200">{selectedMpi.dob}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Gender:</span>
                        <span className="text-slate-200">{selectedMpi.gender}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Mobile:</span>
                        <span className="text-slate-200">{selectedMpi.mobile}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Aadhaar (Masked):</span>
                        <span className="text-slate-200">{selectedMpi.aadhaarHash}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Address Node:</span>
                        <span className="text-slate-200 truncate max-w-[200px]">{selectedMpi.address}</span>
                      </div>
                    </div>

                    {/* Family Mappings */}
                    <div className="pt-4 border-t border-slate-800">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Family Mapping</h4>
                      {selectedMpi.relationships.length === 0 ? (
                        <p className="text-[10px] text-slate-500 italic">No family relationships mapped in MPI registry.</p>
                      ) : (
                        <div className="space-y-1.5">
                          {selectedMpi.relationships.map((rel, i) => (
                            <div key={i} className="flex justify-between bg-slate-950 p-2 rounded border border-slate-800/40 text-xs font-mono">
                              <span className="text-slate-300">{rel.name} ({rel.relation})</span>
                              <span className="text-slate-500">{rel.uhid}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Duplicate Detection Alert & Action panel */}
                  <div className="space-y-4">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Identity Score Assessment</h3>
                      <div className="flex items-center gap-4">
                        <div className="h-16 w-16 rounded-full border-4 border-indigo-500/30 flex flex-col items-center justify-center font-mono text-slate-100">
                          <span className="text-sm font-bold">{selectedMpi.matchingScore ?? 100}%</span>
                          <span className="text-[8px] text-slate-500 leading-none">SCORE</span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-slate-300">Identity resolution score calculated using phonetic matching & mobile hashes.</p>
                          <span className="text-[10px] text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-500/10 inline-block font-mono">
                            Validation Passed
                          </span>
                        </div>
                      </div>
                    </div>

                    {selectedMpi.isDuplicate ? (
                      <div className="bg-amber-950/20 border border-amber-500/20 p-4 rounded-xl space-y-3">
                        <div className="flex gap-2 items-start">
                          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                          <div>
                            <h4 className="text-xs font-semibold text-amber-300">Potential Duplicate Identity Detected</h4>
                            <p className="text-[10px] text-amber-400/80 mt-1">
                              "Rahul K. Sharma" matches "Rahul Sharma" (UHID-2026-0012) at an 88% confidence interval.
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              onMergePatients('p-1', 'p-3');
                              alert('Merged Master Patient Identities in MPI Database.');
                            }}
                            className="flex-1 flex items-center justify-center gap-1 bg-amber-600 hover:bg-amber-500 text-white font-medium text-xs py-1.5 rounded-lg transition-colors"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            Perform Identity Merge
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between h-[115px]">
                        <p className="text-[11px] text-slate-500 leading-relaxed">
                          This Master Patient Index profile does not trigger any duplicate indicators or conflicts. Its verification state across hospitals Apollo and Metro are synchronized.
                        </p>
                        <div className="flex gap-1.5 text-[10px] font-mono text-indigo-400 items-center">
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Cross-Hospital State: SYNCHRONIZED
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-500 text-xs">
                Select an MPI identity node to run matching filters and duplicate validation.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ABHA Creation Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-xl overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
                <h3 className="text-sm font-semibold text-slate-200">National ABHA Generation Sandbox</h3>
                <button onClick={handleCloseModal} className="text-slate-500 hover:text-slate-300 text-xs">Close</button>
              </div>

              {/* Progress Bar */}
              <div className="flex h-1 bg-slate-950">
                <div className={`h-full bg-indigo-500 transition-all duration-300 ${
                  creationStep === 1 ? 'w-1/3' : creationStep === 2 ? 'w-2/3' : 'w-full'
                }`} />
              </div>

              <div className="p-6">
                {creationStep === 1 && (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-400">
                      Enter the patient's legal details below to initiate national Aadhaar/Mobile verification.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Full Name (as in Aadhaar)</label>
                        <input
                          type="text"
                          value={newAbhaName}
                          onChange={e => setNewAbhaName(e.target.value)}
                          placeholder="Rahul Sharma"
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Mobile Number</label>
                        <input
                          type="text"
                          value={newAbhaMobile}
                          onChange={e => setNewAbhaMobile(e.target.value)}
                          placeholder="9876543210"
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Aadhaar / VID Number</label>
                        <input
                          type="text"
                          value={newAbhaAadhaar}
                          onChange={e => setNewAbhaAadhaar(e.target.value)}
                          placeholder="12-digit UID"
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Gender</label>
                        <select
                          value={newAbhaGender}
                          onChange={e => setNewAbhaGender(e.target.value as 'M' | 'F' | 'O')}
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        >
                          <option value="M">Male</option>
                          <option value="F">Female</option>
                          <option value="O">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Date of Birth</label>
                        <input
                          type="date"
                          value={newAbhaDob}
                          onChange={e => setNewAbhaDob(e.target.value)}
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">Full Address</label>
                        <input
                          type="text"
                          value={newAbhaAddress}
                          onChange={e => setNewAbhaAddress(e.target.value)}
                          placeholder="Flat, building, locality"
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">State</label>
                        <input
                          type="text"
                          value={newAbhaState}
                          onChange={e => setNewAbhaState(e.target.value)}
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-semibold text-slate-400 block mb-1">PIN Code</label>
                        <input
                          type="text"
                          value={newAbhaPin}
                          onChange={e => setNewAbhaPin(e.target.value)}
                          className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleCreateAbha}
                      className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2 rounded text-xs transition-colors"
                    >
                      Verify Demographic Details & Send OTP
                    </button>
                  </div>
                )}

                {creationStep === 2 && (
                  <div className="space-y-4 text-center py-6">
                    <div className="mx-auto h-12 w-12 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-500/20 flex items-center justify-center">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200">Aadhaar Linked OTP Verification</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        A verification OTP has been sent to the Aadhaar-registered mobile <strong className="text-indigo-400">{newAbhaMobile}</strong>.
                      </p>
                    </div>

                    <div className="max-w-xs mx-auto">
                      <input
                        type="text"
                        placeholder="Enter 4-digit code (e.g., 1234)"
                        value={otpValue}
                        onChange={e => setOtpValue(e.target.value)}
                        className="w-full bg-slate-950 text-center text-slate-100 text-sm py-2.5 tracking-widest rounded border border-slate-800 focus:outline-none font-mono"
                      />
                      <span className="text-[10px] text-slate-500 mt-2 block italic">Sandbox auto-accepts any 4 characters</span>
                    </div>

                    <div className="flex gap-3 justify-center max-w-xs mx-auto">
                      <button
                        onClick={() => setCreationStep(1)}
                        className="flex-1 bg-slate-950 hover:bg-slate-800 text-xs text-slate-400 py-2 rounded border border-slate-800"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleVerifyOtp}
                        className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-xs text-white py-2 rounded font-medium"
                      >
                        Confirm OTP
                      </button>
                    </div>
                  </div>
                )}

                {creationStep === 3 && (
                  <div className="space-y-4 text-center py-6">
                    <div className="mx-auto h-12 w-12 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                      <FileCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-emerald-400">ABHA Generation Successful</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        The patient record has been successfully cataloged and mapped in the national registry.
                      </p>
                    </div>

                    <button
                      onClick={handleCloseModal}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-6 py-2 rounded font-medium transition-colors"
                    >
                      Return to ABHA Dashboard
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
