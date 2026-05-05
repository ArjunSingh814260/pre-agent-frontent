import React from 'react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { H1, Body } from '../ui/Typography';
import { Card } from '../ui/Card';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden bg-surface-container-lowest border-b border-outline-variant/30">
      <div className="section-container grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="z-10 flex flex-col items-start text-left">
          <Badge className="mb-8">BETA V2.4 IS LIVE</Badge>
          <H1 className="mb-8 leading-[1.1]">AI That Reviews Code Like a Senior Engineer</H1>
          <Body className="mb-12 max-w-[540px] text-lg leading-relaxed">
            Automatic, intelligent GitHub PR reviews. Detect bugs, security risks, performance issues, and architectural flaws with actionable fixes before they hit production.
          </Body>
          <div className="flex flex-wrap gap-5">
            <Button variant="primary" size="lg" icon="terminal" className="px-10">
              Connect GitHub
            </Button>
            <Button variant="outline" size="lg" className="px-10">
              Watch Demo
            </Button>
          </div>
          <div className="mt-16 flex items-center gap-5">
            <div className="flex -space-x-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-11 h-11 rounded-full border-2 border-surface-container-lowest overflow-hidden bg-surface-container">
                   <img
                    alt="User"
                    className="w-full h-full object-cover grayscale opacity-80"
                    src={`https://lh3.googleusercontent.com/aida-public/AB6AXuAXH4r82n3asCoBLf8sJP03jlklhG43U2hKp9PWvx-OtaHy74-hk5LKwrDRpx-rz1-Z7PfLR1GgsA4XYohlEaO54X40bft_QoPol-4HUUqdTy48ZGNzgYZX0DkEv7lNJn93ANE9S-LrGPfFCUfHv0F6__XReWqRr3Y153LsLsPWshNfIl5gVfsrjk3_T2GHyHZeeX5b32kX5Y_mZVbgfckfuOA0xdtMNVyG2uXMSNpnyahI8Pjsc3GKlqrpLaVkjxvOHLqgZ84SKcs`}
                  />
                </div>
              ))}
            </div>
            <p className="text-body-sm text-on-surface-variant font-medium">
              Trusted by <span className="text-white font-bold">2,000+</span> engineering teams
            </p>
          </div>
        </div>
        <div className="relative w-full">
          <div className="absolute -inset-10 bg-primary/15 blur-[120px] rounded-full animate-pulse"></div>
          <Card level={3} className="p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] relative z-10">
            {/* Code Review Mockup */}
            <div className="bg-neutral-950 rounded-lg overflow-hidden border border-outline-variant/50">
              <div className="flex items-center justify-between px-5 py-3 border-b border-outline-variant/30 bg-surface-container-low">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/40"></div>
                </div>
                <span className="text-xs font-mono text-outline font-medium tracking-tight">pr_agent_review.py</span>
              </div>
              <div className="p-8 font-mono text-[13px] leading-relaxed space-y-5">
                <div className="flex gap-6">
                  <span className="text-outline/40 select-none">24</span>
                  <span className="text-primary/90">def calculate_risk_index(data):</span>
                </div>
                <div className="flex gap-6">
                  <span className="text-outline/40 select-none">25</span>
                  <span className="text-white">    risk = 0</span>
                </div>
                <div className="bg-primary/5 border-l-4 border-primary p-5 -mx-8 my-4 relative">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary text-xl">smart_toy</span>
                    <div className="flex-1">
                      <p className="text-primary font-bold mb-2 text-sm">Pr-Agent <span className="font-medium opacity-50 ml-1">suggested a fix</span></p>
                      <p className="text-on-surface-variant leading-relaxed text-sm">Potential <span className="text-error font-bold px-1 rounded bg-error/10">Race Condition</span> detected. Consider using a mutex lock for the risk accumulator when processing parallel datasets.</p>
                      <div className="mt-4 flex gap-3">
                        <button className="bg-primary/20 text-primary px-4 py-1.5 rounded text-[11px] font-bold hover:bg-primary/30 transition-colors">Apply Fix</button>
                        <button className="bg-white/5 text-outline px-4 py-1.5 rounded text-[11px] font-bold hover:bg-white/10 transition-colors">Explain</button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <span className="text-outline/40 select-none">26</span>
                  <span className="text-white">    for item in data:</span>
                </div>
              </div>
            </div>
            {/* Score Ring Floating */}
            <div className="absolute -bottom-8 -right-8 bg-surface-container-highest border border-outline-variant p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-5 glass">
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-outline-variant/30" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="5"></circle>
                  <circle className="text-primary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="176" strokeDashoffset="35" strokeWidth="5" strokeLinecap="round"></circle>
                </svg>
                <span className="absolute font-h3 text-xl text-white">82</span>
              </div>
              <div>
                <p className="text-[10px] text-label-caps text-outline uppercase tracking-[0.1em] font-bold mb-1">Health Score</p>
                <p className="text-base font-bold text-white tracking-tight">Clinical Grade</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
