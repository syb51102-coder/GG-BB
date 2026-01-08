
import React from 'react';
import { Feature } from '../types';

interface FeatureItemProps {
  feature: Feature;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ feature }) => {
  return (
    <div className="relative pl-16">
      <span className="absolute left-0 top-0 text-7xl font-bold text-white/5 select-none leading-none">
        {feature.id}
      </span>
      <div className="relative z-10">
        <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed font-light">
          {feature.description}
        </p>
      </div>
    </div>
  );
};

export default FeatureItem;
