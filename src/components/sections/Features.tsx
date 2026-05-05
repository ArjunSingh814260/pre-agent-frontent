import React from 'react';
import { Card } from '../ui/Card';
import { H2, H3, Body } from '../ui/Typography';

const features = [
  {
    icon: 'sync_alt',
    title: 'GitHub Integration',
    description: 'Seamless webhooks and native app integration. Works where you code without changing your habits.',
  },
  {
    icon: 'hub',
    title: 'Multi-Agent Analysis',
    description: 'Specialized agents for performance, security, and logic errors work in parallel for total coverage.',
  },
  {
    icon: 'auto_fix_high',
    title: 'Smart Suggestions',
    description: 'One-click refactors and automated fixes for common architectural flaws and code smells.',
  },
  {
    icon: 'history',
    title: 'Review History',
    description: 'Track improvements over time with comprehensive logs of every review and suggestion ever made.',
  },
  {
    icon: 'security',
    title: 'Performance & Security',
    description: 'Detect memory leaks, OWASP vulnerabilities, and inefficient database queries automatically.',
  },
  {
    icon: 'groups',
    title: 'Team Collaboration',
    description: 'Standardize code quality across the entire org with shared rulesets and automated enforcement.',
  },
];

export const Features: React.FC = () => {
  return (
    <section className="py-32 bg-surface-container-lowest">
      <div className="section-container">
        <div className="text-center mb-20">
          <H2 className="mb-6">Precision Analysis for Every PR</H2>
          <Body className="max-w-[700px] mx-auto text-lg">
            Engineered for reliability, Pr-Agent integrates deeply with your workflow to provide immediate, high-fidelity code insights.
          </Body>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="p-8 group hover:border-primary/50 hover:bg-surface-container-high transition-all duration-500 cursor-default">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500">
                <span className="material-symbols-outlined text-2xl">{feature.icon}</span>
              </div>
              <H3 className="mb-4 tracking-tight">{feature.title}</H3>
              <Body size="sm" className="leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                {feature.description}
              </Body>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
