import React from 'react';
import { H2, Body } from '../ui/Typography';

const steps = [
  {
    num: '01',
    title: 'Connect Repo',
    description: 'Grant Pr-Agent read/write access to your GitHub repositories.',
    active: true,
  },
  {
    num: '02',
    title: 'Open PR',
    description: 'Code as usual and open a pull request. Pr-Agent triggers automatically.',
  },
  {
    num: '03',
    title: 'AI Analysis',
    description: 'Our agents perform a clinical scan of every line for logic and style.',
  },
  {
    num: '04',
    title: 'Get Review',
    description: 'Receive high-quality actionable comments directly in your PR thread.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-32 bg-surface-container-low overflow-hidden border-y border-outline-variant/30">
      <div className="section-container">
        <div className="mb-20 text-center">
          <H2 className="mb-6">Zero-Config Deployment</H2>
          <Body className="max-w-[600px] mx-auto">
            Get up and running in minutes. Our platform handles the complexity so you can focus on writing great code.
          </Body>
        </div>
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant/30 hidden md:block"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            {steps.map((step) => (
              <div key={step.num} className="relative z-10 flex flex-col items-center text-center group">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-8 font-bold text-xl bg-surface-container-lowest border-2 transition-all duration-500 ${step.active ? 'border-primary text-primary shadow-[0_0_20px_rgba(192,193,255,0.2)]' : 'border-outline-variant text-on-surface-variant group-hover:border-primary/50 group-hover:text-primary/70'}`}>
                  {step.num}
                </div>
                <h4 className="text-white font-bold text-lg mb-3 tracking-tight">{step.title}</h4>
                <Body size="sm" className="max-w-[200px] mx-auto opacity-70 group-hover:opacity-100 transition-opacity">
                  {step.description}
                </Body>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
