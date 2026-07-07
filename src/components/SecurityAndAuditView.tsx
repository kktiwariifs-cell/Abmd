import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Shield, 
  Key, 
  Eye, 
  RotateCw, 
  Bell, 
  Clock, 
  Check, 
  Play, 
  Pause, 
  ShieldAlert, 
  FileCheck, 
  MessageSquare, 
  Mail, 
  Smartphone, 
  Search, 
  Calendar 
} from 'lucide-react';
import { AuditRecord, BackgroundJob } from '../types';

interface SecurityAndAuditViewProps {
  audits: AuditRecord[];
  jobs: BackgroundJob[];
  onAddAudit: (audit: AuditRecord) => void;
  onUpdateJobStatus: (id: string, status: BackgroundJob['status']) => void;
}

export default function SecurityAndAuditView({
  audits,
  jobs,
  onAddAudit,
  onUpdateJobStatus
}: SecurityAndAuditViewProps) {
  const [activeTab, setActiveTab] = useState<'SECURITY' | 'AUDIT' | 'SCHEDULER'>('SECURITY');

  // Security states
  const [rsaKeyHash, setRsaKeyHash] = useState('0x4F1E9A28BC9D...88A43E');
  const [rotating, setRotating] = useState(false);
  const [mfaEnabled, setMfaEnabled] = useState(true);

  // Audit states
  const [auditFilter, setAuditFilter] = useState<'ALL' | 'SUCCESS' | 'WARNING' | 'CRITICAL'>('ALL');
  const [auditSearch, setAuditSearch] = useState('');

  // Notifications states
  const [notifySms, setNotifySms] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyWhatsApp, setNotifyWhatsApp] = useState(false);

  // Rotate RSA encryption key pair
  const handleRotateKeys = () => {
    setRotating(true);
    setTimeout(() => {
      const randHash = '0x' + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase() + '...KEY_ROTATED';
      setRsaKeyHash(randHash);
      setRotating(false);

      // Add audit log
      const newAudit: AuditRecord = {
        id: `aud-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        actor: 'Admin. Mohan Kumar',
        action: 'ROTATE_KEYS',
        module: 'Security & Certificates',
        details: `Cryptographic RSA Key rotated successfully. New fingerprint: ${randHash}`,
        ipAddress: '192.168.10.12',
        status: 'SUCCESS'
      };
      onAddAudit(newAudit);
      alert('RSA Public/Private Keypair rotated successfully. New session decryption hashes registered at ABDM Sandbox Gateway.');
    }, 1500);
  };

  // Filter audits
  const filteredAudits = audits.filter(a => {
    const matchesFilter = auditFilter === 'ALL' || a.status === auditFilter;
    const matchesSearch = a.actor.toLowerCase().includes(auditSearch.toLowerCase()) || 
                          a.action.toLowerCase().includes(auditSearch.toLowerCase()) || 
                          a.details.toLowerCase().includes(auditSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Tab selectors */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('SECURITY')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'SECURITY' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Security, Keys & Notifications
        </button>
        <button
          onClick={() => setActiveTab('AUDIT')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'AUDIT' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Compliance & Auditing Logs
        </button>
        <button
          onClick={() => setActiveTab('SCHEDULER')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'SCHEDULER' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Scheduler & Queue manager
        </button>
      </div>

      {activeTab === 'SECURITY' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cryptographic Key Store */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-5 flex flex-col justify-between h-[450px] shadow-lg">
            <div className="space-y-4">
              <div className="border-b border-teal-500/20 pb-3 flex justify-between items-center">
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider flex items-center gap-1.5">
                  <Key className="h-4 w-4 text-teal-300" />
                  ABDM Key Certificate Store
                </h3>
              </div>

              <div className="space-y-3.5 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-teal-300/80 block mb-1">RSA Encryption Certificate Hash (2048-bit)</span>
                  <div className="p-2.5 bg-black/40 rounded border border-teal-500/10 text-teal-300 select-all font-mono text-[11px] truncate">
                    {rsaKeyHash}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-teal-300/80 block mb-1">Active Client Credentials</span>
                  <div className="space-y-1.5 text-[10px] text-teal-150/70">
                    <div className="flex justify-between border-b border-teal-500/10 pb-1">
                      <span>Gateway Client ID:</span>
                      <span className="text-teal-100">SBX_METRO_IND_004</span>
                    </div>
                    <div className="flex justify-between border-b border-teal-500/10 pb-1">
                      <span>Encryption Type:</span>
                      <span className="text-teal-100">TLS_AES_256_GCM</span>
                    </div>
                    <div className="flex justify-between border-b border-teal-500/10 pb-1">
                      <span>Certificate State:</span>
                      <span className="text-emerald-400 font-semibold">AUTHENTICATED</span>
                    </div>
                  </div>
                </div>

                {/* MFA slider */}
                <div className="flex justify-between items-center bg-black/30 p-2.5 rounded border border-teal-500/10 font-sans">
                  <div>
                    <h5 className="text-xs text-teal-100 font-semibold">Node MFA Authorization</h5>
                    <p className="text-[10px] text-teal-300/60 mt-0.5">Enforce dual-signoff on EMR updates</p>
                  </div>
                  <button
                    onClick={() => setMfaEnabled(!mfaEnabled)}
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors focus:outline-none ${mfaEnabled ? 'bg-teal-500' : 'bg-teal-950 border border-teal-800'}`}
                  >
                    <div className={`h-4 w-4 rounded-full bg-white transition-transform ${mfaEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={handleRotateKeys}
              disabled={rotating}
              className="w-full bg-teal-650 hover:bg-teal-600 disabled:bg-teal-950 disabled:text-teal-650 text-white font-semibold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <RotateCw className={`h-3.5 w-3.5 ${rotating ? 'animate-spin' : ''}`} />
              {rotating ? 'Computing RSA Hash pairs...' : 'Rotate Encryption Keys'}
            </button>
          </div>

          {/* Notification Rules Engine */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between h-[450px]">
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">Alert Notification Engine Rules</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Define automated alerts sent to patients and clinical practitioners on ABDM triggers.</p>
                </div>
                <Bell className="h-4.5 w-4.5 text-indigo-400" />
              </div>

              {/* Rules List */}
              <div className="space-y-4 text-xs">
                {/* Rule 1 */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-slate-200 flex items-center gap-1.5">
                      <Smartphone className="h-3.5 w-3.5 text-indigo-400" />
                      ABHA Creation SMS Alert
                    </h4>
                    <p className="text-[10px] text-slate-500">Automated SMS dispatched to patients upon successfully mapping ABHA profile.</p>
                  </div>
                  <button
                    onClick={() => setNotifySms(!notifySms)}
                    className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                      notifySms 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/10' 
                        : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {notifySms ? 'ENABLED (SMS Active)' : 'DISABLED'}
                  </button>
                </div>

                {/* Rule 2 */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-slate-200 flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-indigo-400" />
                      Consent Approval Alert
                    </h4>
                    <p className="text-[10px] text-slate-500">Dispatch clinical notification to EMR queue when a patient grants access.</p>
                  </div>
                  <button
                    onClick={() => setNotifyEmail(!notifyEmail)}
                    className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                      notifyEmail 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/10' 
                        : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {notifyEmail ? 'ENABLED (Email Queue)' : 'DISABLED'}
                  </button>
                </div>

                {/* Rule 3 */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div className="space-y-1">
                    <h4 className="font-semibold text-slate-200 flex items-center gap-1.5">
                      <MessageSquare className="h-3.5 w-3.5 text-emerald-400" />
                      WhatsApp Consent Revoked alert
                    </h4>
                    <p className="text-[10px] text-slate-500">Instant WhatsApp dispatch informing user if security access profile is modified.</p>
                  </div>
                  <button
                    onClick={() => setNotifyWhatsApp(!notifyWhatsApp)}
                    className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                      notifyWhatsApp 
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/10' 
                        : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {notifyWhatsApp ? 'ENABLED (WhatsApp Live)' : 'DISABLED'}
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert('Dispatched test alerts across SMS/Email sandbox channels')}
              className="w-fit self-end text-xs bg-slate-950 hover:bg-slate-850 text-slate-300 font-mono font-semibold py-1.5 px-4 rounded border border-slate-800"
            >
              Trigger System Diagnostic Alert Test
            </button>
          </div>
        </div>
      ) : activeTab === 'AUDIT' ? (
        /* Compliance & Auditing Logs Tab */
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">ABDM Compliance Audit Vault</h3>
              <p className="text-xs text-slate-500 mt-0.5">Every system access, key rotation, and FHIR transmission logged natively.</p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              {['ALL', 'SUCCESS', 'WARNING', 'CRITICAL'].map(filter => (
                <button
                  key={filter}
                  onClick={() => setAuditFilter(filter as any)}
                  className={`px-3 py-1.5 rounded-lg border font-mono font-medium transition-colors ${
                    auditFilter === filter
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search Auditor, Module, Details..."
              value={auditSearch}
              onChange={e => setAuditSearch(e.target.value)}
              className="w-full bg-slate-950 text-slate-100 text-xs pl-9 pr-4 py-2.5 rounded-lg border border-slate-800 focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          {/* Logs table */}
          <div className="border border-slate-800 bg-slate-950 rounded-xl overflow-hidden font-mono text-xs">
            <div className="bg-slate-900/60 p-3 border-b border-slate-800 flex justify-between text-slate-500 text-[10px]">
              <span>AUDIT EVENT DETAILS</span>
              <span>STATE</span>
            </div>

            <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
              {filteredAudits.map(aud => (
                <div key={aud.id} className="p-3 border-b border-slate-800/40 flex justify-between items-start hover:bg-slate-900/20 gap-4 text-[11px] leading-relaxed">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-300 font-bold">{aud.actor}</span>
                      <span className="text-[10px] text-slate-500">{aud.timestamp}</span>
                      <span className="text-[10px] bg-slate-900 text-indigo-400 px-1.5 py-0.25 rounded border border-slate-800">
                        {aud.module}
                      </span>
                    </div>
                    <p className="text-slate-400 leading-normal">{aud.details}</p>
                    <p className="text-[10px] text-slate-600">Actor IP: {aud.ipAddress} | Event ID: {aud.id}</p>
                  </div>

                  <span className={`font-bold uppercase text-[10px] px-2 py-0.5 rounded shrink-0 ${
                    aud.status === 'SUCCESS' ? 'bg-emerald-950 text-emerald-400' : 
                    aud.status === 'WARNING' ? 'bg-amber-950 text-amber-400' : 
                    'bg-red-950 text-red-400'
                  }`}>
                    {aud.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Scheduler & Queue Manager Tab */
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-200">Asynchronous Background Scheduler (CRON)</h3>
            <p className="text-xs text-slate-500 mt-0.5">Automated queue worker processing failed transfers, transaction retries, and data sync buffers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {jobs.map(job => {
              return (
                <div key={job.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex justify-between items-center gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-200 truncate">{job.name}</span>
                      <span className={`text-[9px] font-mono px-1.5 py-0.25 rounded font-bold ${
                        job.status === 'RUNNING' ? 'bg-indigo-950 text-indigo-400 animate-pulse' : 
                        job.status === 'ACTIVE' ? 'bg-emerald-950 text-emerald-400' : 
                        'bg-slate-900 text-slate-500'
                      }`}>
                        {job.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono">Interval: {job.schedule}</p>
                    <div className="flex gap-4 text-[9px] text-slate-600 font-mono">
                      <span>Last: {job.lastRun.split(' ')[1]}</span>
                      <span>Next: {job.nextRun.split(' ')[1]}</span>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {job.status === 'ACTIVE' || job.status === 'RUNNING' ? (
                      <button
                        onClick={() => onUpdateJobStatus(job.id, 'PAUSED')}
                        className="p-1.5 text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-850 rounded"
                        title="Pause Job Queue"
                      >
                        <Pause className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => onUpdateJobStatus(job.id, 'ACTIVE')}
                        className="p-1.5 text-indigo-400 hover:text-indigo-200 bg-slate-900 border border-slate-850 rounded"
                        title="Activate Job Queue"
                      >
                        <Play className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
