import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Settings, 
  Building2, 
  Download, 
  FileCheck, 
  CheckCircle, 
  Sliders, 
  ShieldAlert, 
  Cpu, 
  Database, 
  Info, 
  RefreshCw, 
  ToggleLeft, 
  Sparkles 
} from 'lucide-react';
import { HospitalBranch } from '../types';

interface AdminAndMultiHospitalViewProps {
  branches: HospitalBranch[];
  onUpdateBranchLimit: (id: string, limit: number) => void;
  onToggleBranchStatus: (id: string) => void;
}

export default function AdminAndMultiHospitalView({
  branches,
  onUpdateBranchLimit,
  onToggleBranchStatus
}: AdminAndMultiHospitalViewProps) {
  const [activeTab, setActiveTab] = useState<'REPORTS' | 'CONFIG' | 'MULTI'>('MULTI');

  // Reports state
  const [compilingReport, setCompilingReport] = useState(false);
  const [compiledReportReady, setCompiledReportReady] = useState(false);

  // Config states
  const [gatewayTimeout, setGatewayTimeout] = useState('5000');
  const [encryptionProtocol, setEncryptionProtocol] = useState('AES-256-GCM');
  const [autoRetryLimit, setAutoRetryLimit] = useState('5');
  const [selectedLanguage, setSelectedLanguage] = useState('en-IN');

  const handleCompileReport = () => {
    setCompilingReport(true);
    setCompiledReportReady(false);
    setTimeout(() => {
      setCompilingReport(false);
      setCompiledReportReady(true);
      alert('National ABDM Audit Report compiled successfully for NHA portal upload.');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('MULTI')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'MULTI' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Multi-Hospital Tenant Master (Module 22)
        </button>
        <button
          onClick={() => setActiveTab('REPORTS')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'REPORTS' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          National Reports & Statistics (Module 19)
        </button>
        <button
          onClick={() => setActiveTab('CONFIG')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'CONFIG' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          System Config Rules (Module 20)
        </button>
      </div>

      {activeTab === 'MULTI' ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-6">
          <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Centralized Tenant & License Controller</h3>
              <p className="text-xs text-slate-500 mt-0.5">Centrally monitoring separate branches, database connections, and National API rate limits.</p>
            </div>
            <span className="text-xs text-indigo-400 bg-indigo-950/20 px-2.5 py-1 rounded font-mono font-bold border border-indigo-500/10 flex items-center gap-1.5">
              <Building2 className="h-4 w-4" />
              Multi-Hospital Core Engine
            </span>
          </div>

          {/* Branches Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {branches.map(br => {
              const usedPercentage = Math.min(100, Math.round((br.apiUsedCount / br.apiLimitMax) * 100));
              return (
                <div key={br.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col justify-between h-[230px]">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-bold text-slate-200 leading-tight">{br.name}</h4>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">{br.location}</p>
                      </div>
                      <button
                        onClick={() => onToggleBranchStatus(br.id)}
                        className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                          br.status === 'ACTIVE' 
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}
                      >
                        {br.status}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400 pt-1">
                      <div className="bg-slate-900/40 p-1.5 rounded border border-slate-850">
                        <span className="text-slate-500">ABHA Linked:</span>
                        <p className="text-xs text-slate-200 font-bold mt-0.5">{br.abhaLinkedCount}</p>
                      </div>
                      <div className="bg-slate-900/40 p-1.5 rounded border border-slate-850">
                        <span className="text-slate-500">Records Exchanged:</span>
                        <p className="text-xs text-slate-200 font-bold mt-0.5">{br.recordsSharedCount}</p>
                      </div>
                    </div>
                  </div>

                  {/* API Caps Adjustment slider */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-slate-500">ABDM API CAP:</span>
                      <span className="text-indigo-400 font-bold">
                        {br.apiUsedCount.toLocaleString()} / {br.apiLimitMax.toLocaleString()} (Limit)
                      </span>
                    </div>

                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${usedPercentage > 85 ? 'bg-rose-500' : 'bg-indigo-500'}`}
                        style={{ width: `${usedPercentage}%` }}
                      />
                    </div>

                    {/* Change limit Cap */}
                    <div className="flex gap-2 items-center text-[10px] font-mono justify-end">
                      <span className="text-slate-500">Modify Limit Cap:</span>
                      <input
                        type="number"
                        value={br.apiLimitMax}
                        step="10000"
                        onChange={e => onUpdateBranchLimit(br.id, parseInt(e.target.value) || 10000)}
                        className="bg-slate-900 text-slate-200 text-[10px] w-20 px-1 py-0.5 rounded border border-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : activeTab === 'REPORTS' ? (
        /* National Reports Tab */
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-200">ABDM Milestones Compliance Audits</h3>
            <p className="text-xs text-slate-500 mt-0.5">Aggregate logs required to maintain sandbox integration verification certificates.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Stat card 1 */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Consent Acceptance Index</span>
              <p className="text-2xl font-bold text-emerald-400">92.4%</p>
              <span className="text-[9px] text-slate-400 leading-none block">Passed on 13 consents</span>
            </div>

            {/* Stat card 2 */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">FHIR Translation Compliance</span>
              <p className="text-2xl font-bold text-indigo-400">100%</p>
              <span className="text-[9px] text-slate-400 leading-none block">Zero schema validator schema flags</span>
            </div>

            {/* Stat card 3 */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono space-y-2">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Average Transfer Rate</span>
              <p className="text-2xl font-bold text-indigo-400">1.2s</p>
              <span className="text-[9px] text-slate-400 leading-none block">Diffie-Hellman encryption latency</span>
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-300">Generate National ABDM Activity Report</h4>
              <p className="text-[10px] text-slate-500">Compiles the active clinic history, ABHA registry hashes, and exchange tables to standard JSON.</p>
              {compiledReportReady && (
                <span className="text-[10px] text-emerald-400 font-mono font-bold block pt-1 flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Report Ready: ABDM_REPORTS_Q2_2026.json
                </span>
              )}
            </div>

            <button
              onClick={handleCompileReport}
              disabled={compilingReport}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors shrink-0 flex items-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              {compilingReport ? 'Compiling JSON metrics...' : 'Compile Compliance Report'}
            </button>
          </div>
        </div>
      ) : (
        /* Configuration Tab */
        <form onSubmit={e => { e.preventDefault(); alert('Saved global integration parameters successfully.'); }} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-200">Global API Gateway Parameters</h3>
            <p className="text-xs text-slate-500 mt-0.5">Configure timeout thresholds, default crypto block-ciphers, and diagnostic flags.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-semibold text-slate-400 block mb-1">Gateway Connection Timeout (ms)</label>
              <input
                type="text"
                required
                value={gatewayTimeout}
                onChange={e => setGatewayTimeout(e.target.value)}
                className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-400 block mb-1">Diffie-Hellman Session Cipher Block</label>
              <select
                value={encryptionProtocol}
                onChange={e => setEncryptionProtocol(e.target.value)}
                className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none font-mono"
              >
                <option value="AES-256-GCM">AES-256-GCM (NHA Default)</option>
                <option value="ChaCha20-Poly1305">ChaCha20-Poly1305 (Ultra fast)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-400 block mb-1">Asynchronous Retry Attempts</label>
              <input
                type="text"
                required
                value={autoRetryLimit}
                onChange={e => setAutoRetryLimit(e.target.value)}
                className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] font-semibold text-slate-400 block mb-1">Standardized Localization Node</label>
              <select
                value={selectedLanguage}
                onChange={e => setSelectedLanguage(e.target.value)}
                className="w-full bg-slate-950 text-slate-100 text-xs p-2.5 rounded border border-slate-800 focus:outline-none"
              >
                <option value="en-IN">English (India)</option>
                <option value="hi-IN">Hindi (India)</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-2 border-t border-slate-800/60">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-5 py-2 rounded font-semibold transition-colors"
            >
              Save Configuration Settings
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
