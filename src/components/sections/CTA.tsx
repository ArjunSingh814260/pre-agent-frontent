import React from 'react';
import { Button } from '../ui/Button';
import { H1, Body } from '../ui/Typography';

export const CTA: React.FC = () => {
  return (
    <section className="py-32 bg-surface-container-lowest relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center bg-surface-container-high border border-primary/20 rounded-[2rem] py-20 px-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.4)]">
          <H1 className="mb-8 leading-tight">Ready to Elevate Your <br className="hidden md:block" /> Code Quality?</H1>
          <Body className="text-xl mb-12 max-w-2xl mx-auto opacity-80">
            Start your 14-day free trial today. No credit card required. Experience clinical precision in every pull request.
          </Body>
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Button variant="primary" size="lg" className="px-12 py-5 text-lg">
              Get Started for Free
            </Button>
            <Button variant="outline" size="lg" className="px-12 py-5 text-lg">
              Talk to Sales
            </Button>
          </div>
          <p className="mt-10 text-body-sm text-on-surface-variant font-medium">
            Join 2,000+ teams shipping better code daily.
          </p>
        </div>
      </div>
    </section>
  );
};
