import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code, 
  Terminal, 
  Settings, 
  Layers, 
  Play, 
  CheckCircle, 
  RefreshCw, 
  Database, 
  Cpu, 
  AlertTriangle, 
  HelpCircle, 
  ShieldCheck, 
  Braces, 
  Network, 
  Globe 
} from 'lucide-react';
import { GatewayLog } from '../types';
import { SAMPLE_FHIR_RESOURCES } from '../data';

interface FhirAndIntegrationViewProps {
  logs: GatewayLog[];
  onTriggerApiTest: (log: GatewayLog) => void;
}

export default function FhirAndIntegrationView({
  logs,
  onTriggerApiTest
}: FhirAndIntegrationViewProps) {
  const [activeTab, setActiveTab] = useState<'FHIR' | 'GATEWAY' | 'ADAPTER'>('FHIR');

  // FHIR states
  const [selectedResourceType, setSelectedResourceType] = useState<string>('Patient');
  const [fhirJson, setFhirJson] = useState<string>(SAMPLE_FHIR_RESOURCES['Patient']);
  const [fhirValidationResult, setFhirValidationResult] = useState<{ status: 'IDLE' | 'VALIDATING' | 'SUCCESS' | 'FAILED'; error?: string }>({ status: 'IDLE' });
  const [localCode, setLocalCode] = useState('HTN-101');
  const [mappedTerm, setMappedTerm] = useState('SNOMED CT: 38341003 | Essential Hypertension');

  // Gateway states
  const [isSandbox, setIsSandbox] = useState<boolean>(true);
  const [apiVersion, setApiVersion] = useState<'v0.5' | 'v1.0'>('v0.5');
  const [handshakeStatus, setHandshakeStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('SUCCESS');

  // Adapter states
  const [sourceSystem, setSourceSystem] = useState('HMS_SQL_DB');
  const [targetProtocol, setTargetProtocol] = useState('REST_FHIR_JSON');
  const [adapterLogs, setAdapterLogs] = useState<string[]>([
    '[INIT] HMS Adapter loaded for MS-SQL connector...',
    '[IDLE] Awaiting trigger events on database transactions.'
  ]);

  // Handle FHIR selection
  const handleResourceTypeChange = (type: string) => {
    setSelectedResourceType(type);
    setFhirJson(SAMPLE_FHIR_RESOURCES[type] || '{}');
    setFhirValidationResult({ status: 'IDLE' });
  };

  const validateFhir = () => {
    setFhirValidationResult({ status: 'VALIDATING' });
    setTimeout(() => {
      try {
        JSON.parse(fhirJson);
        setFhirValidationResult({ status: 'SUCCESS' });
      } catch (err: any) {
        setFhirValidationResult({ status: 'FAILED', error: `JSON Parse Error: ${err.message}` });
      }
    }, 1000);
  };

  const translateTerminology = () => {
    if (localCode.toUpperCase().includes('HTN') || localCode.toUpperCase().includes('HYPER')) {
      setMappedTerm('SNOMED CT: 38341003 | Essential Hypertension (ICD-10: I10)');
    } else if (localCode.toUpperCase().includes('LIP') || localCode.toUpperCase().includes('CHOL')) {
      setMappedTerm('SNOMED CT: 166831008 | Serum lipid profile assessment');
    } else if (localCode.toUpperCase().includes('APPN') || localCode.toUpperCase().includes('SURG')) {
      setMappedTerm('SNOMED CT: 80146002 | Appendectomy surgical procedure');
    } else {
      setMappedTerm('SNOMED CT: 71388002 | Unspecified general clinical assessment');
    }
  };

  const runAdapterTest = () => {
    setAdapterLogs(prev => [
      ...prev,
      `[TRIGGER] Simulating new record generation in ${sourceSystem}`,
      `[PARSING] Extracted clinical fields. Standardizing structure to HL7 v4 FHIR Bundle...`,
      `[SUCCESS] Map finished. Translated ${sourceSystem} row to ${targetProtocol} schema.`
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('FHIR')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'FHIR' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          FHIR Translation Engine
        </button>
        <button
          onClick={() => setActiveTab('GATEWAY')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'GATEWAY' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Gateway sandbox terminal
        </button>
        <button
          onClick={() => setActiveTab('ADAPTER')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'ADAPTER' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          API Integration Hub (Adapters)
        </button>
      </div>

      {activeTab === 'FHIR' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Terminology & Config */}
          <div className="lg:col-span-1 space-y-4">
            {/* Terminology Mapper */}
            <div className="card-teal-gradient border rounded-xl p-5 space-y-4 shadow-lg">
              <div className="border-b border-teal-500/20 pb-3 flex justify-between items-center">
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">ABDM Terminology Mapper</h3>
                <Cpu className="h-4 w-4 text-teal-300" />
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-[10px] font-semibold text-teal-300/80 block mb-1">Local Diagnostic / Drug Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={localCode}
                      onChange={e => setLocalCode(e.target.value)}
                      placeholder="e.g. HTN-101"
                      className="flex-1 bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
                    />
                    <button
                      type="button"
                      onClick={translateTerminology}
                      className="bg-teal-600 hover:bg-teal-500 text-white px-3 py-1.5 rounded text-xs font-semibold transition-colors"
                    >
                      Map
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-teal-300/85 block font-mono">National Standardized Mapping:</span>
                  <div className="p-2.5 bg-black/50 rounded border border-teal-500/20 text-[11px] font-mono text-emerald-300 leading-normal">
                    {mappedTerm}
                  </div>
                </div>

                <p className="text-[10px] text-teal-300/70 leading-normal">
                  ABDM mandates converting internal ERP codes to standard **SNOMED CT**, **LOINC**, or **RxNorm** vocabularies for cross-hospital records.
                </p>
              </div>
            </div>

            {/* Supported Resources Checklist */}
            <div className="card-teal-gradient border rounded-xl p-5 space-y-3 shadow-lg">
              <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider pb-1">Compliant FHIR Resources</h3>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-teal-200">
                {['Patient', 'Observation', 'MedicationRequest', 'Encounter', 'Condition', 'Procedure', 'AllergyIntolerance', 'DiagnosticReport'].map(res => (
                  <div key={res} className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded border border-teal-500/20">
                    <CheckCircle className="h-3 w-3 text-teal-300 shrink-0" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: FHIR Code Editor & Validation */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col h-[520px] justify-between">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Braces className="h-4 w-4 text-indigo-400" />
                  <h3 className="text-sm font-semibold text-slate-200">Interactive FHIR compiler</h3>
                </div>
                <div className="flex gap-2">
                  <select
                    value={selectedResourceType}
                    onChange={e => handleResourceTypeChange(e.target.value)}
                    className="bg-slate-950 text-slate-100 text-xs px-2.5 py-1 rounded border border-slate-800 focus:outline-none font-mono"
                  >
                    <option value="Patient">Patient Resource Schema</option>
                    <option value="Observation">Observation (Vitals) Schema</option>
                    <option value="Prescription">Prescription (Medication) Schema</option>
                  </select>
                </div>
              </div>

              {/* JSON code view */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono">Resource Payload (V4.0.1 Draft)</span>
                <textarea
                  value={fhirJson}
                  onChange={e => setFhirJson(e.target.value)}
                  className="w-full h-[280px] bg-slate-950 text-emerald-400 font-mono text-xs p-3 rounded-lg border border-slate-800 focus:outline-none resize-none leading-relaxed custom-scrollbar"
                />
              </div>
            </div>

            {/* Validation Trigger & Alert */}
            <div className="border-t border-slate-800/60 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="text-xs font-mono">
                {fhirValidationResult.status === 'IDLE' && (
                  <span className="text-slate-500">Validation Status: Awaiting check</span>
                )}
                {fhirValidationResult.status === 'VALIDATING' && (
                  <span className="text-indigo-400 animate-pulse flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    Running ABDM Schema Assertions...
                  </span>
                )}
                {fhirValidationResult.status === 'SUCCESS' && (
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <ShieldCheck className="h-4.5 w-4.5" />
                    Passed: Compliant HL7 V4.0.1 Resource Object
                  </span>
                )}
                {fhirValidationResult.status === 'FAILED' && (
                  <span className="text-red-400 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="h-4.5 w-4.5" />
                    {fhirValidationResult.error}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={validateFhir}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
              >
                <Play className="h-3.5 w-3.5" />
                Validate Resource Schema
              </button>
            </div>
          </div>
        </div>
      ) : activeTab === 'GATEWAY' ? (
        /* Gateway Sandbox Terminal Tab */
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-6">
          {/* Settings / Heartbeat */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800 pb-4 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">ABDM National Gateway Registry Sync</h3>
              <p className="text-xs text-slate-500 mt-1">Configuring connection tokens and inspecting raw asynchronous request logs.</p>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              <div className="flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                <span className="text-slate-500">API:</span>
                <button 
                  onClick={() => setApiVersion(apiVersion === 'v0.5' ? 'v1.0' : 'v0.5')}
                  className="text-indigo-400 font-bold hover:underline"
                >
                  {apiVersion}
                </button>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                <span className="text-slate-500">Channel:</span>
                <button
                  onClick={() => setIsSandbox(!isSandbox)}
                  className="text-indigo-400 font-bold hover:underline"
                >
                  {isSandbox ? 'SANDBOX' : 'PRODUCTION'}
                </button>
              </div>
            </div>
          </div>

          {/* Terminal Console */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Terminal className="h-4 w-4 text-emerald-400" />
              Live Gateway Webhook Simulator
            </h4>

            <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden font-mono text-xs">
              {/* Header */}
              <div className="bg-slate-900/60 px-4 py-2 border-b border-slate-800 flex justify-between text-slate-500 text-[10px]">
                <span>PATH / CALL METRIC</span>
                <div className="flex gap-6">
                  <span>LATENCY</span>
                  <span>STATUS</span>
                </div>
              </div>

              {/* Logs */}
              <div className="p-2 space-y-1 max-h-[250px] overflow-y-auto custom-scrollbar">
                {logs.map(log => (
                  <div key={log.id} className="p-2 rounded hover:bg-slate-900/40 flex justify-between items-center text-[11px] leading-relaxed border-b border-slate-800/20">
                    <div className="flex items-center gap-3">
                      <span className={`font-bold px-1.5 py-0.25 rounded text-[9px] ${log.type === 'INBOUND' ? 'bg-indigo-950 text-indigo-400' : 'bg-amber-950 text-amber-400'}`}>
                        {log.type}
                      </span>
                      <span className="text-slate-300 font-bold">{log.apiPath}</span>
                      <span className="text-slate-500 text-[10px]">{log.timestamp}</span>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-slate-400">{log.durationMs}ms</span>
                      <span className={`font-bold ${log.status === 'SUCCESS' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {log.responseCode} ({log.status})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* API Integration Hub (Adapters) Tab */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Configuration */}
          <div className="lg:col-span-1 card-teal-gradient border rounded-xl p-5 flex flex-col justify-between h-[450px] shadow-lg">
            <div className="space-y-4">
              <div className="border-b border-teal-500/20 pb-3 flex justify-between items-center">
                <h3 className="text-xs font-bold text-teal-100 uppercase tracking-wider">REST / SOAP HL7 Adapter</h3>
                <Database className="h-4 w-4 text-teal-300" />
              </div>

              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="text-[10px] font-semibold text-teal-300/80 block mb-1">Source System Connector</label>
                  <select
                    value={sourceSystem}
                    onChange={e => setSourceSystem(e.target.value)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
                  >
                    <option value="HMS_SQL_DB">HMS SQL Direct Database Sync</option>
                    <option value="LIS_SOAP_API">LIS Pathology Lab SOAP API</option>
                    <option value="RIS_HL7_PACS">RIS Radiology PACS (HL7 V2)</option>
                    <option value="EMR_CSV_DUMP">EMR CSV Flat File Dump</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-teal-300/80 block mb-1">Target Protocol Translation</label>
                  <select
                    value={targetProtocol}
                    onChange={e => setTargetProtocol(e.target.value)}
                    className="w-full bg-black/40 text-teal-50 text-xs p-2 rounded border border-teal-500/20 focus:outline-none focus:border-teal-400 font-mono"
                  >
                    <option value="REST_FHIR_JSON">REST-based FHIR (JSON Bundle)</option>
                    <option value="GATEWAY_SOAP_XML">Gateway Native SOAP Client</option>
                  </select>
                </div>

                <p className="text-[10px] text-teal-300/70 leading-normal">
                  The Adapter builder maps non-FHIR compliant local hospital datastores directly into schema-conformant FHIR packets for real-time ABDM transmissions.
                </p>
              </div>
            </div>

            <button
              onClick={runAdapterTest}
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs py-2 rounded-lg transition-colors mt-4 flex items-center justify-center gap-1.5"
            >
              <Play className="h-3.5 w-3.5" />
              Test Source Mapping
            </button>
          </div>

          {/* Right Live console output */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between h-[450px]">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-200">Integration Adapter Tester</h3>
              
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl font-mono text-xs text-slate-400 space-y-1.5 h-[280px] overflow-y-auto custom-scrollbar">
                {adapterLogs.map((item, i) => (
                  <div key={i} className="leading-relaxed">
                    <span className="text-indigo-500 mr-2">&gt;&gt;</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setAdapterLogs(['[INIT] HMS Adapter re-loaded.'])}
              className="w-fit self-end text-xs text-slate-500 hover:text-slate-300 font-mono"
            >
              Clear Adapter Terminal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
