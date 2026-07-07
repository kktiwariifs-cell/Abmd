import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Key, 
  Layers, 
  TrendingUp, 
  Clock, 
  Server, 
  FileText, 
  Network, 
  HelpCircle, 
  RefreshCw 
} from 'lucide-react';
import { ABDM_MILESTONES } from '../data';

interface DashboardViewProps {
  abhaCount: number;
  consentCount: number;
  recordsShared: number;
  recordsRetrieved: number;
  failedCount: number;
  onNavigate: (moduleIndex: number) => void;
}

export default function DashboardView({
  abhaCount,
  consentCount,
  recordsShared,
  recordsRetrieved,
  failedCount,
  onNavigate
}: DashboardViewProps) {
  const [gatewayStatus, setGatewayStatus] = useState<'ONLINE' | 'OFFLINE' | 'PINGING'>('ONLINE');
  const [lastPing, setLastPing] = useState<string>('Just now');
  const [queueCount, setQueueCount] = useState<number>(3);

  const triggerPing = () => {
    setGatewayStatus('PINGING');
    setTimeout(() => {
      setGatewayStatus('ONLINE');
      const now = new Date();
      setLastPing(now.toLocaleTimeString());
    }, 1000);
  };

  const dashboardCards = [
    {
      title: 'Connected HMS Systems',
      value: '4/4',
      status: 'All Active',
      subtext: 'Apollo, Metro South, Metro Indiranagar, Satellite',
      icon: Network,
      color: 'border-emerald-500/20 text-emerald-400 bg-emerald-950/20',
      action: () => onNavigate(22)
    },
    {
      title: 'Active ABHA Registrations',
      value: abhaCount,
      status: '+2 Today',
      subtext: 'Aadhaar Verified & OTP Verified Map',
      icon: Activity,
      color: 'border-blue-500/20 text-blue-400 bg-blue-950/20',
      action: () => onNavigate(2)
    },
    {
      title: 'Consent Agreements',
      value: consentCount,
      status: '1 Pending Approval',
      subtext: 'Patient-controlled granular records',
      icon: Layers,
      color: 'border-amber-500/20 text-amber-400 bg-amber-950/20',
      action: () => onNavigate(7)
    },
    {
      title: 'Health Records Shared (HIP)',
      value: recordsShared,
      status: 'Direct ABDM Exchange',
      subtext: 'FHIR translation pipeline active',
      icon: FileText,
      color: 'border-purple-500/20 text-purple-400 bg-purple-950/20',
      action: () => onNavigate(8)
    },
    {
      title: 'Health Records Retrieved (HIU)',
      value: recordsRetrieved,
      status: 'Decrypted Clinical View',
      subtext: 'Fully parsed FHIR bundle records',
      icon: TrendingUp,
      color: 'border-teal-500/20 text-teal-400 bg-teal-950/20',
      action: () => onNavigate(9)
    },
    {
      title: 'Failed Gateway Handshakes',
      value: failedCount,
      status: 'Auto-retrying in background',
      subtext: 'Errors queued in Scheduler Module',
      icon: ShieldAlert,
      color: failedCount > 0 ? 'border-red-500/30 text-red-400 bg-red-950/20' : 'border-gray-800 text-gray-400 bg-gray-900/10',
      action: () => onNavigate(13)
    }
  ];

  return (
    <div className="space-y-6">
      {/* Upper Status & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 header-magenta-gradient p-5 rounded-2xl border border-rose-950/40 shadow-xl overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-lg font-bold text-white flex items-center gap-2 font-display">
            ABDM Sandbox Exchange Node
            <span className="text-[10px] bg-rose-950/40 text-rose-200 px-2.5 py-0.5 rounded-full font-mono border border-rose-500/30 font-bold">
              M2/M3 Compliant
            </span>
          </h1>
          <p className="text-xs text-rose-100/90 mt-1 max-w-2xl leading-relaxed font-medium">
            Centrally routing clinical data between internal EMR/LIS and Indian National Health Authority (NHA) Gateway.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-rose-500/20">
            <span className={`h-2.5 w-2.5 rounded-full ${
              gatewayStatus === 'ONLINE' ? 'bg-emerald-400 animate-pulse' : 
              gatewayStatus === 'OFFLINE' ? 'bg-red-500' : 'bg-amber-400 animate-spin'
            }`} />
            <span className="text-xs font-mono text-rose-100 font-bold">
              Gateway: {gatewayStatus}
            </span>
          </div>

          <button 
            onClick={triggerPing}
            disabled={gatewayStatus === 'PINGING'}
            className="p-1.5 text-rose-100 hover:text-white hover:bg-rose-950/20 rounded-lg border border-rose-500/20 transition-colors bg-black/30"
            title="Ping ABDM Gateway"
          >
            <RefreshCw className={`h-4 w-4 ${gatewayStatus === 'PINGING' ? 'animate-spin text-rose-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Critical Alert Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start gap-3 bg-amber-950/20 border border-amber-500/20 p-3.5 rounded-xl">
          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-medium text-amber-300">ABDM Encryption Certificates Expiring Soon</h4>
            <p className="text-[11px] text-amber-400/80 mt-0.5">
              Production TLS encryption keypair expires in 12 days (2026-07-17). Auto-renewal request is queued.
            </p>
            <button 
              onClick={() => onNavigate(15)} 
              className="text-[11px] font-semibold text-amber-300 hover:underline mt-1.5 block"
            >
              Rotate Key Pair &rarr;
            </button>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-blue-950/20 border border-blue-500/20 p-3.5 rounded-xl">
          <Clock className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-medium text-blue-300">Pending Sync Queues & Transactions</h4>
            <p className="text-[11px] text-blue-400/80 mt-0.5">
              {queueCount} records are held in transaction buffers waiting for patient authorization tokens.
            </p>
            <button 
              onClick={() => onNavigate(18)} 
              className="text-[11px] font-semibold text-blue-300 hover:underline mt-1.5 block"
            >
              Inspect Scheduler & Queue &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {dashboardCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              onClick={card.action}
              className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 cursor-pointer transition-all flex flex-col justify-between group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-medium text-slate-400">{card.title}</p>
                  <p className="text-2xl font-bold text-slate-100 mt-1 font-mono">{card.value}</p>
                </div>
                <div className={`p-2 rounded-lg border ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px]">
                <span className="text-emerald-400 font-medium">{card.status}</span>
                <span className="text-slate-400 group-hover:text-slate-300 transition-colors truncate max-w-[150px]">{card.subtext}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lower Dashboard Split: Milestones Compliance & Live Node Config */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Milestones */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center justify-between">
            <span>ABDM National Milestone compliance</span>
            <span className="text-xs text-slate-400 font-normal">Step-by-step audit</span>
          </h3>
          <div className="space-y-4">
            {ABDM_MILESTONES.map((ms, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="shrink-0">
                  {ms.status === 'COMPLETED' ? (
                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <span className="h-4 w-4 rounded-full border-2 border-dashed border-blue-500 animate-spin block" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-slate-300 truncate">{ms.name}</span>
                    <span className="text-slate-500 font-mono text-[10px]">{ms.date}</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${ms.status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                      style={{ width: `${ms.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Node configuration list */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <Server className="h-4 w-4 text-indigo-400" />
              Node Infrastructure
            </h3>
            <div className="space-y-3">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/50 flex justify-between items-center">
                <span className="text-xs text-slate-400">ABHA Registry Core</span>
                <span className="text-xs text-emerald-400 font-mono bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/10">Active V2</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/50 flex justify-between items-center">
                <span className="text-xs text-slate-400">HFR Facility Directory</span>
                <span className="text-xs text-emerald-400 font-mono bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/10">Synchronized</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/50 flex justify-between items-center">
                <span className="text-xs text-slate-400">HPR Practitioner directory</span>
                <span className="text-xs text-emerald-400 font-mono bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/10">Linked (3 Doctors)</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/50 flex justify-between items-center">
                <span className="text-xs text-slate-400">FHIR Engine Engine</span>
                <span className="text-xs text-emerald-400 font-mono bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/10">HL7 v4.0.1</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-400">
            <span>Ping Latency: <strong className="font-mono text-slate-300">42ms</strong></span>
            <span>Uptime: <strong className="font-mono text-slate-300">99.98%</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
