import React from 'react';

const companies = ['TECHCORE', 'NEURALINK', 'DATASTREAM', 'CLOUDPULSE', 'BYTEFORGE'];

export const TrustLine: React.FC = () => {
  return (
    <div className="py-12 bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-7xl mx-auto px-8 flex flex-wrap justify-between items-center opacity-40 grayscale gap-8">
        {companies.map((company) => (
          <span key={company} className="text-xl font-black tracking-tighter text-white">
            {company}
          </span>
        ))}
      </div>
    </div>
  );
};
