
import React from 'react';
import ParticleCanvas from './ParticleCanvas';
import { Shield } from './icons/Shield';
import { Search } from './icons/Search';
import { Brain } from './icons/Brain';
import { Sparkles } from './icons/Sparkles';
import { useMousePosition } from '../hooks/useMousePosition';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  style?: React.CSSProperties;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, style }) => (
  <div
    className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all transform hover:-translate-y-2"
    style={style}
  >
    {icon}
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-blue-100/70">{description}</p>
  </div>
);

interface HomePageProps {
  setActiveTab: (tab: 'home' | 'verify') => void;
}

const HomePage: React.FC<HomePageProps> = ({ setActiveTab }) => {
  const mousePos = useMousePosition();

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-900">
      <ParticleCanvas />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/20 to-slate-900/80 z-10" />
      
      <div className="relative z-20 min-h-screen flex flex-col">
        <nav className="backdrop-blur-md bg-white/5 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="text-blue-400" size={32} />
              <span className="text-white font-bold text-xl">TruthGuard AI</span>
            </div>
            <button
              onClick={() => setActiveTab('verify')}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all transform hover:scale-105"
            >
              Verify Claims
            </button>
          </div>
        </nav>

        <main className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div 
              className="mb-12 inline-block"
              style={{
                transform: `perspective(1000px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-500 blur-3xl opacity-50 animate-pulse" />
                <Shield className="relative text-blue-400" size={120} strokeWidth={1.5} />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Verify Misinformation
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Generate Truth
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-blue-100/80 mb-12 max-w-3xl mx-auto leading-relaxed">
              AI-powered verification system that fact-checks claims and generates 
              accessible counter-narratives for different audiences.
            </p>

            <button
              onClick={() => setActiveTab('verify')}
              className="group px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold text-xl flex items-center gap-3 hover:shadow-2xl hover:shadow-blue-500/50 transition-all transform hover:scale-105 mx-auto"
            >
              Start Verification
              <Search className="group-hover:scale-110 transition-transform" size={24} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
              <FeatureCard
                icon={<div className="mb-4 inline-block p-4 bg-blue-500/20 rounded-xl"><Search className="text-blue-400" size={32} /></div>}
                title="AI Verification"
                description="Cross-references claims against authoritative databases and fact-check sources."
                style={{ transform: `perspective(1000px) rotateX(${mousePos.y * 0.1}deg) rotateY(${mousePos.x * 0.1}deg)` }}
              />
              <FeatureCard
                icon={<div className="mb-4 inline-block p-4 bg-cyan-500/20 rounded-xl"><Brain className="text-cyan-400" size={32} /></div>}
                title="Smart Analysis"
                description="Deep learning models assess credibility and risk levels of misinformation."
                style={{ transform: `perspective(1000px) rotateX(${mousePos.y * 0.1}deg) rotateY(${mousePos.x * 0.1}deg)` }}
              />
              <FeatureCard
                icon={<div className="mb-4 inline-block p-4 bg-purple-500/20 rounded-xl"><Sparkles className="text-purple-400" size={32} /></div>}
                title="Counter-Narratives"
                description="Auto-generates fact-based responses tailored for different audience types."
                style={{ transform: `perspective(1000px) rotateX(${mousePos.y * 0.1}deg) rotateY(${mousePos.x * 0.1}deg)` }}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomePage;
