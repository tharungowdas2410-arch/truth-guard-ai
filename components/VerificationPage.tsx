
import React, { useState } from 'react';
import { Shield } from './icons/Shield';
import { Search } from './icons/Search';
import { Sparkles } from './icons/Sparkles';
import { AlertTriangle } from './icons/AlertTriangle';
import { CheckCircle } from './icons/CheckCircle';
import { FileText } from './icons/FileText';
import { Brain } from './icons/Brain';
import { TrendingUp } from './icons/TrendingUp';
import { VerificationResult, VerificationCategory } from '../types';
import { verifyClaimAndGenerateNarratives } from '../services/geminiService';

interface VerificationPageProps {
  setActiveTab: (tab: 'home' | 'verify') => void;
}

const NarrativeCard: React.FC<{ icon: React.ReactNode; title: string; content: string; gradient: string; borderColor: string }> = ({ icon, title, content, gradient, borderColor }) => (
  <div className={`bg-gradient-to-r ${gradient} border ${borderColor} rounded-xl p-6`}>
    <div className="flex items-center gap-3 mb-3">
      {icon}
      <span className="font-bold text-gray-900 text-lg">{title}</span>
    </div>
    <p className="text-gray-800 leading-relaxed">{content}</p>
  </div>
);

const ResultDisplay: React.FC<{ result: VerificationResult }> = ({ result }) => (
  <div className="space-y-6">
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="flex items-start gap-4 mb-6">
        <div className={`p-3 rounded-full ${result.riskLevel === 'Critical' ? 'bg-red-100' : 'bg-orange-100'}`}>
          <AlertTriangle className={result.riskLevel === 'Critical' ? 'text-red-600' : 'text-orange-600'} size={32} />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className={`px-4 py-1 rounded-full text-sm font-semibold ${result.riskLevel === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}>
              {result.riskLevel.toUpperCase()} RISK
            </span>
            <span className="px-4 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-700">
              {result.category.toUpperCase()}
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Verification Results</h3>
          <p className="text-gray-700 mb-4 italic">"{result.claim}"</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-red-50 rounded-lg p-4 text-center sm:text-left"><p className="text-sm text-gray-600 mb-1">Verdict</p><p className="text-xl font-bold text-red-600">{result.verdict}</p></div>
            <div className="bg-blue-50 rounded-lg p-4 text-center sm:text-left"><p className="text-sm text-gray-600 mb-1">Confidence</p><p className="text-xl font-bold text-blue-600">{result.confidence.toFixed(1)}%</p></div>
            <div className="bg-purple-50 rounded-lg p-4 text-center sm:text-left"><p className="text-sm text-gray-600 mb-1">Credibility</p><p className="text-xl font-bold text-purple-600">{result.credibilityScore.toFixed(1)}%</p></div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><FileText size={20} className="text-gray-600" /> Key Findings</h4>
            <ul className="space-y-2">
              {result.keyFindings.map((finding, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-700"><span className="text-blue-600 mt-1">&#8226;</span>{finding}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-white rounded-xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Sparkles className="text-purple-600" size={28} /> Generated Counter-Narratives</h3>
      <div className="space-y-4">
        <NarrativeCard icon={<div className="p-2 bg-green-500 rounded-lg"><TrendingUp size={20} className="text-white" /></div>} title="General Public Version" content={result.counterNarratives.general} gradient="from-green-50 to-emerald-50" borderColor="border-green-200" />
        <NarrativeCard icon={<div className="p-2 bg-purple-500 rounded-lg"><Sparkles size={20} className="text-white" /></div>} title="Youth-Focused Version (18-25)" content={result.counterNarratives.youth} gradient="from-purple-50 to-pink-50" borderColor="border-purple-200" />
        <NarrativeCard icon={<div className="p-2 bg-blue-500 rounded-lg"><Brain size={20} className="text-white" /></div>} title="Technical/Academic Version" content={result.counterNarratives.technical} gradient="from-blue-50 to-cyan-50" borderColor="border-blue-200" />
      </div>
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200"><p className="text-sm text-gray-600"><span className="font-semibold">💡 Usage Tip:</span> Select the appropriate narrative based on your target audience. Each is optimized for different communication styles while maintaining factual accuracy.</p></div>
    </div>
  </div>
);

const VerificationPage: React.FC<VerificationPageProps> = ({ setActiveTab }) => {
  const [category, setCategory] = useState<VerificationCategory>('health');
  const [inputClaim, setInputClaim] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async () => {
    if (!inputClaim.trim()) return;
    
    setIsVerifying(true);
    setResult(null);
    setError(null);

    const apiResult = await verifyClaimAndGenerateNarratives(inputClaim, category);

    if (apiResult) {
      setResult(apiResult);
    } else {
      setError("Sorry, something went wrong during verification. Please try again.");
    }
    
    setIsVerifying(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto p-6">
        <header className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <button onClick={() => setActiveTab('home')} className="flex items-center gap-3 hover:opacity-80 transition-opacity mb-2">
            <Shield className="text-blue-600" size={36} />
            <h1 className="text-3xl font-bold text-gray-900">TruthGuard AI</h1>
          </button>
          <p className="text-gray-600">Verify claims and generate counter-narratives</p>
        </header>

        <main>
          <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Search className="text-blue-600" size={28} /> Claim Verification</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Category</label>
                <div className="flex gap-3">
                  <button onClick={() => setCategory('health')} className={`px-6 py-2 rounded-lg font-medium transition-all ${category === 'health' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Health Crisis</button>
                  <button onClick={() => setCategory('election')} className={`px-6 py-2 rounded-lg font-medium transition-all ${category === 'election' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>Election Integrity</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Enter Claim to Verify</label>
                <textarea
                  value={inputClaim}
                  onChange={(e) => setInputClaim(e.target.value)}
                  placeholder={category === 'health' ? "Example: Vaccines contain microchips for tracking people." : "Example: Voting machines switched millions of votes."}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                />
              </div>
              <button onClick={handleVerify} disabled={isVerifying || !inputClaim.trim()} className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                {isVerifying ? (
                  <><div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" /> Verifying Claim...</>
                ) : (
                  <><Search size={24} /> Verify & Generate Narratives</>
                )}
              </button>
            </div>
          </div>
          {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert"><span className="block sm:inline">{error}</span></div>}
          {result && <ResultDisplay result={result} />}
        </main>
      </div>
    </div>
  );
};

export default VerificationPage;
