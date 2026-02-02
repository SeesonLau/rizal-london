'use client';

import { useState } from 'react';
import { Annotation } from '@/lib/types';
import { ChevronRight } from 'lucide-react';

interface AnnotationComparisonProps {
  annotations: Annotation[];
}

const AnnotationComparison: React.FC<AnnotationComparisonProps> = ({ annotations }) => {
  const [selectedAnnotation, setSelectedAnnotation] = useState(annotations[0]);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Topic Selector */}
      <div className="bg-neutral-100 p-4 border-b border-neutral-200">
        <h3 className="font-display font-bold text-lg text-neutral-900 mb-3">
          Select an Annotation Example
        </h3>
        <div className="flex flex-wrap gap-2">
          {annotations.map((annotation) => (
            <button
              key={annotation.id}
              onClick={() => setSelectedAnnotation(annotation)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                selectedAnnotation.id === annotation.id
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-neutral-700 hover:bg-neutral-50 border border-neutral-300'
              }`}
            >
              {annotation.topic}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Panel */}
      <div className="grid md:grid-cols-2 divide-x divide-neutral-200">
        {/* Morga's Text */}
        <div className="p-6 bg-red-50">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <h4 className="font-display font-bold text-lg text-neutral-900">
              Morga's Original Text
            </h4>
          </div>
          <div className="bg-white rounded-lg p-5 border-2 border-red-200 min-h-[150px]">
            <p className="text-neutral-700 leading-relaxed italic">
              "{selectedAnnotation.morgaText}"
            </p>
          </div>
        </div>

        {/* Rizal's Response */}
        <div className="p-6 bg-green-50">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <h4 className="font-display font-bold text-lg text-neutral-900">
              Rizal's Annotation
            </h4>
          </div>
          <div className="bg-white rounded-lg p-5 border-2 border-green-200 min-h-[150px]">
            <p className="text-neutral-700 leading-relaxed">
              {selectedAnnotation.rizalResponse}
            </p>
          </div>
        </div>
      </div>

      {/* Significance */}
      <div className="p-6 bg-primary-50 border-t border-primary-200">
        <div className="flex items-start gap-3">
          <ChevronRight className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-neutral-900 mb-2">Why This Matters</h4>
            <p className="text-neutral-700 leading-relaxed">
              {selectedAnnotation.significance}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnotationComparison;
