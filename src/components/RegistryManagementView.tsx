import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building, 
  Search, 
  MapPin, 
  QrCode, 
  Award, 
  Plus, 
  Clock, 
  UserCheck, 
  Layers, 
  ShieldCheck, 
  CheckCircle, 
  Check, 
  Activity, 
  RefreshCw 
} from 'lucide-react';
import { HFRFacility, HPRDoctor } from '../types';

interface RegistryManagementViewProps {
  facilities: HFRFacility[];
  doctors: HPRDoctor[];
  onAddFacility: (facility: HFRFacility) => void;
  onAddDoctor: (doctor: HPRDoctor) => void;
  onVerifyDoctor: (id: string) => void;
}

export default function RegistryManagementView({
  facilities,
  doctors,
  onAddFacility,
  onAddDoctor,
  onVerifyDoctor
}: RegistryManagementViewProps) {
  const [activeTab, setActiveTab] = useState<'HFR' | 'HPR'>('HFR');

  // HFR states
  const [hfrSearch, setHfrSearch] = useState('');
  const [selectedFacility, setSelectedFacility] = useState<HFRFacility | null>(facilities[0]);
  const [showAddFacility, setShowAddFacility] = useState(false);

  // New Facility Form
  const [facName, setFacName] = useState('');
  const [facType, setFacType] = useState('General Hospital');
  const [facOwnership, setFacOwnership] = useState<'GOVERNMENT' | 'PRIVATE' | 'TRUST' | 'PPP'>('PRIVATE');
  const [facNabh, setFacNabh] = useState<'ACCREDITED' | 'COOPERATING' | 'NOT_ACCREDITED'>('ACCREDITED');
  const [facLat, setFacLat] = useState('28.6139');
  const [facLon, setFacLon] = useState('77.2090');
  const [facDepts, setFacDepts] = useState('Cardiology, Neurology, General Practice');

  // HPR states
  const [hprSearch, setHprSearch] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<HPRDoctor | null>(doctors[0]);
  const [showAddDoctor, setShowAddDoctor] = useState(false);

  // New Doctor Form
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('');
  const [docQual, setDocQual] = useState('');
  const [docLicense, setDocLicense] = useState('');
  const [docState, setDocState] = useState('Delhi');
  const [docDepts, setDocDepts] = useState('General Medicine');

  // Filtered lists
  const filteredFacilities = facilities.filter(f => 
    f.name.toLowerCase().includes(hfrSearch.toLowerCase()) ||
    f.hfrId.toLowerCase().includes(hfrSearch.toLowerCase()) ||
    f.departments.some(d => d.toLowerCase().includes(hfrSearch.toLowerCase()))
  );

  const filteredDoctors = doctors.filter(d => 
    d.name.toLowerCase().includes(hprSearch.toLowerCase()) ||
    d.hprId.toLowerCase().includes(hprSearch.toLowerCase()) ||
    d.speciality.toLowerCase().includes(hprSearch.toLowerCase())
  );

  const handleCreateFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facName) return;

    const newFac: HFRFacility = {
      id: `fac-${Date.now()}`,
      hfrId: `HFR-IN-${Math.floor(10000 + Math.random() * 90000)}`,
      name: facName,
      type: facType,
      ownership: facOwnership,
      nabhStatus: facNabh,
      latitude: parseFloat(facLat) || 28.6139,
      longitude: parseFloat(facLon) || 77.2090,
      services: ['OPD', 'LAB', 'EMERGENCY'],
      departments: facDepts.split(',').map(d => d.trim()),
      status: 'ACTIVE',
      qrCodeUrl: `FAC-QR-${Date.now()}`
    };

    onAddFacility(newFac);
    setSelectedFacility(newFac);
    setShowAddFacility(false);
    // Reset
    setFacName('');
  };

  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !docLicense) return;

    const randPart1 = Math.floor(10 + Math.random() * 89);
    const randPart2 = Math.floor(1000 + Math.random() * 8900);
    const randPart3 = Math.floor(1000 + Math.random() * 8900);
    const randPart4 = Math.floor(1000 + Math.random() * 8900);

    const newDoc: HPRDoctor = {
      id: `doc-${Date.now()}`,
      hprId: `HPR-${randPart1}-${randPart2}-${randPart3}-${randPart4}`,
      name: docName,
      speciality: docSpecialty,
      qualification: docQual,
      licenseNumber: docLicense,
      registrationState: docState,
      digitalSignatureHash: `sha256:d8c0c44298fc1c149afbf4c8996fb92427ae${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'VERIFIED',
      departments: docDepts.split(',').map(d => d.trim()),
      qrCodeUrl: `DOC-QR-${Date.now()}`
    };

    onAddDoctor(newDoc);
    setSelectedDoctor(newDoc);
    setShowAddDoctor(false);
    // Reset
    setDocName('');
    setDocLicense('');
    setDocSpecialty('');
  };

  return (
    <div className="space-y-6">
      {/* Tab select */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('HFR')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'HFR' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          HFR - Health Facility Registry
        </button>
        <button
          onClick={() => setActiveTab('HPR')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'HPR' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          HPR - Healthcare Professional Registry
        </button>
      </div>

      {activeTab === 'HFR' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Facility Directory */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-4 flex flex-col h-[550px] shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">Facility Directory</h3>
                <p className="text-[9px] text-teal-300/80">Connected ABDM hospital nodes</p>
              </div>
              <button
                onClick={() => setShowAddFacility(!showAddFacility)}
                className="flex items-center gap-1 bg-teal-650 hover:bg-teal-600 text-white text-[11px] px-2.5 py-1 rounded transition-colors font-semibold"
              >
                <Plus className="h-3 w-3 text-teal-200" />
                Register Node
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search Facility or Dept..."
                value={hfrSearch}
                onChange={e => setHfrSearch(e.target.value)}
                className="w-full bg-black/40 text-teal-50 text-xs pl-9 pr-4 py-2 rounded-lg border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              {filteredFacilities.map(f => (
                <div
                  key={f.id}
                  onClick={() => { setSelectedFacility(f); setShowAddFacility(false); }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedFacility?.id === f.id && !showAddFacility
                      ? 'border-teal-300 bg-teal-950/40 shadow-inner' 
                      : 'border-teal-500/10 hover:bg-black/30 bg-black/15'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-teal-100">{f.name}</h4>
                    <span className="text-[8px] bg-teal-500/10 text-teal-300 px-1.5 py-0.5 rounded border border-teal-500/25 font-mono">
                      {f.nabhStatus}
                    </span>
                  </div>
                  <p className="text-[10px] text-teal-300/80 mt-1 font-mono">{f.hfrId}</p>
                  <div className="flex justify-between text-[9px] text-teal-300/60 mt-2 font-mono">
                    <span>{f.type}</span>
                    <span>{f.ownership}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Registration Viewer or Form */}
          <div className="lg:col-span-2">
            {showAddFacility ? (
              <form onSubmit={handleCreateFacility} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-semibold text-slate-200">Register New Hospital Facility in ABDM</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Demographics and mapping nodes will be broadcasted to sandbox gateway.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Facility / Hospital Name</label>
                    <input
                      type="text"
                      required
                      value={facName}
                      onChange={e => setFacName(e.target.value)}
                      placeholder="e.g. Apollo Diagnostics Hub"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Facility Type</label>
                    <input
                      type="text"
                      value={facType}
                      onChange={e => setFacType(e.target.value)}
                      placeholder="e.g. Superspeciality Hospital"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Ownership</label>
                    <select
                      value={facOwnership}
                      onChange={e => setFacOwnership(e.target.value as any)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    >
                      <option value="PRIVATE">Private Private</option>
                      <option value="GOVERNMENT">Government / Public</option>
                      <option value="TRUST">Charitable Trust</option>
                      <option value="PPP">PPP Scheme</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">NABH Accreditation State</label>
                    <select
                      value={facNabh}
                      onChange={e => setFacNabh(e.target.value as any)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    >
                      <option value="ACCREDITED">Fully Accredited</option>
                      <option value="COOPERATING">Cooperating Node</option>
                      <option value="NOT_ACCREDITED">Not Accredited</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-semibold text-slate-400 block mb-1">Latitude</label>
                      <input
                        type="text"
                        value={facLat}
                        onChange={e => setFacLat(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold text-slate-400 block mb-1">Longitude</label>
                      <input
                        type="text"
                        value={facLon}
                        onChange={e => setFacLon(e.target.value)}
                        className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Connected Departments (comma separated)</label>
                    <input
                      type="text"
                      value={facDepts}
                      onChange={e => setFacDepts(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddFacility(false)}
                    className="bg-slate-950 hover:bg-slate-800 text-xs text-slate-400 px-4 py-2 rounded border border-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-5 py-2 rounded font-semibold"
                  >
                    Broadcast to HFR
                  </button>
                </div>
              </form>
            ) : selectedFacility ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
                <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider">HFR Node Node</span>
                    <h2 className="text-lg font-bold text-slate-100">{selectedFacility.name}</h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono">{selectedFacility.hfrId}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded font-mono border ${
                    selectedFacility.status === 'ACTIVE' 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                      : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                  }`}>
                    {selectedFacility.status}
                  </span>
                </div>

                {/* Details split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Institutional Meta</h4>
                      <div className="space-y-1 text-xs font-mono">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Ownership:</span>
                          <span className="text-slate-200">{selectedFacility.ownership}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Institutional Type:</span>
                          <span className="text-slate-200">{selectedFacility.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Accreditation:</span>
                          <span className="text-slate-200 text-indigo-400 font-semibold">{selectedFacility.nabhStatus}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">GIS Location Node</h4>
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950 p-2.5 rounded border border-slate-800/40">
                        <MapPin className="h-4 w-4 text-rose-500" />
                        <span>Lat: {selectedFacility.latitude}</span>
                        <span className="text-slate-700">|</span>
                        <span>Lon: {selectedFacility.longitude}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Connected Departments</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedFacility.departments.map((dept, i) => (
                          <span key={i} className="text-[10px] font-mono bg-slate-950 text-slate-300 px-2.5 py-1 rounded border border-slate-800">
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* QR Card */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between items-center text-center">
                    <div>
                      <Building className="h-6 w-6 text-indigo-400 mx-auto" />
                      <h4 className="text-xs font-bold text-slate-200 mt-2">ABDM Facility QR Identity</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">Scan to auto-discover and link OPD health records in any ABDM App</p>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg my-3">
                      <QrCode className="h-28 w-28 text-black" />
                    </div>

                    <button
                      onClick={() => alert('Downloaded PDF Registration Profile')}
                      className="w-full flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-[10px] font-mono font-bold text-slate-300 py-1.5 rounded border border-slate-800"
                    >
                      Download Registration Certificate
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-500 text-xs">
                Select a facility node to view registered ABDM records.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* HPR - Healthcare Professional Registry Tab */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: HPR list */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-4 flex flex-col h-[550px] shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">HPR Directory</h3>
                <p className="text-[9px] text-teal-300/80">Verified doctor license registry</p>
              </div>
              <button
                onClick={() => setShowAddDoctor(!showAddDoctor)}
                className="flex items-center gap-1 bg-teal-650 hover:bg-teal-600 text-white text-[11px] px-2.5 py-1 rounded transition-colors font-semibold"
              >
                <Plus className="h-3 w-3 text-teal-200" />
                Register Doctor
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-teal-400" />
              <input
                type="text"
                placeholder="Search Specialty, Doctor..."
                value={hprSearch}
                onChange={e => setHprSearch(e.target.value)}
                className="w-full bg-black/40 text-teal-50 text-xs pl-9 pr-4 py-2 rounded-lg border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
              {filteredDoctors.map(d => (
                <div
                  key={d.id}
                  onClick={() => { setSelectedDoctor(d); setShowAddDoctor(false); }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedDoctor?.id === d.id && !showAddDoctor
                      ? 'border-teal-300 bg-teal-950/40 shadow-inner' 
                      : 'border-teal-500/10 hover:bg-black/30 bg-black/15'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-teal-100">{d.name}</h4>
                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/25 font-mono">
                      {d.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-teal-300/80 mt-1 font-mono">{d.hprId}</p>
                  <div className="flex justify-between text-[9px] text-teal-300/60 mt-2 font-mono">
                    <span>{d.speciality}</span>
                    <span>{d.licenseNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: HPR viewer or form */}
          <div className="lg:col-span-2">
            {showAddDoctor ? (
              <form onSubmit={handleCreateDoctor} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-sm font-semibold text-slate-200">Register New Doctor in HPR</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Licenses will be verified with State Medical Council registries.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Doctor Name (with Prefix)</label>
                    <input
                      type="text"
                      required
                      value={docName}
                      onChange={e => setDocName(e.target.value)}
                      placeholder="e.g. Dr. Neha Patel"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Speciality Category</label>
                    <input
                      type="text"
                      required
                      value={docSpecialty}
                      onChange={e => setDocSpecialty(e.target.value)}
                      placeholder="e.g. Cardiologist"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Qualification Degree</label>
                    <input
                      type="text"
                      required
                      value={docQual}
                      onChange={e => setDocQual(e.target.value)}
                      placeholder="e.g. MD, DM (Cardiology)"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">State License Number</label>
                    <input
                      type="text"
                      required
                      value={docLicense}
                      onChange={e => setDocLicense(e.target.value)}
                      placeholder="e.g. DMC-2012-9843"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">State Council Registry</label>
                    <input
                      type="text"
                      value={docState}
                      onChange={e => setDocState(e.target.value)}
                      placeholder="e.g. Delhi Medical Council"
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="text-[10px] font-semibold text-slate-400 block mb-1">Assigned Departments (comma separated)</label>
                    <input
                      type="text"
                      value={docDepts}
                      onChange={e => setDocDepts(e.target.value)}
                      className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddDoctor(false)}
                    className="bg-slate-950 hover:bg-slate-800 text-xs text-slate-400 px-4 py-2 rounded border border-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-5 py-2 rounded font-semibold"
                  >
                    Submit HPR Registry
                  </button>
                </div>
              </form>
            ) : selectedDoctor ? (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
                <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider">HPR Verified Practitioner</span>
                    <h2 className="text-lg font-bold text-slate-100">{selectedDoctor.name}</h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono">{selectedDoctor.hprId}</p>
                  </div>
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded font-mono border border-emerald-500/20 flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified License
                  </span>
                </div>

                {/* Details split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Academic & Licensing</h4>
                      <div className="space-y-1.5 text-xs font-mono">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Degree Qualification:</span>
                          <span className="text-slate-200">{selectedDoctor.qualification}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Speciality:</span>
                          <span className="text-slate-200">{selectedDoctor.speciality}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">License Number:</span>
                          <span className="text-slate-200 text-indigo-400">{selectedDoctor.licenseNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">State Registry:</span>
                          <span className="text-slate-200">{selectedDoctor.registrationState}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Digital Signature Key (ABDM Cryptography)</h4>
                      <div className="p-2 bg-slate-950 rounded border border-slate-800/40 text-[9px] font-mono text-slate-400 break-all leading-relaxed select-all">
                        {selectedDoctor.digitalSignatureHash}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Department Mappings</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDoctor.departments.map((dept, i) => (
                          <span key={i} className="text-[10px] font-mono bg-slate-950 text-slate-300 px-2.5 py-1 rounded border border-slate-800">
                            {dept}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Doc QR code */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between items-center text-center">
                    <div>
                      <Award className="h-6 w-6 text-indigo-400 mx-auto" />
                      <h4 className="text-xs font-bold text-slate-200 mt-2">ABDM Practitioner QR</h4>
                      <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">Required for electronic prescription signing on mobile</p>
                    </div>

                    <div className="bg-white p-2.5 rounded-lg my-3">
                      <QrCode className="h-28 w-28 text-black" />
                    </div>

                    <button
                      onClick={() => onVerifyDoctor(selectedDoctor.id)}
                      className="w-full flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-[10px] font-mono font-bold text-slate-300 py-1.5 rounded border border-slate-800"
                    >
                      Verify Practitioner Signature Node
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center text-slate-500 text-xs">
                Select a practitioner node to view verified medical credentials.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
