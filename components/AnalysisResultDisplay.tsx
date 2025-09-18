import React from 'react';
import type { AnalysisResult, RelatedLink } from '../types';

interface AnalysisResultDisplayProps {
  result: AnalysisResult;
  relatedLinks: RelatedLink[] | null;
}

const InfoCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, icon, children, className = '' }) => (
    <div className={`bg-slate-800/50 p-6 rounded-lg border border-slate-700 h-full ${className}`}>
        <div className="flex items-center gap-3 mb-4">
            {icon}
            <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
        </div>
        <div className="text-slate-300 space-y-3">
            {children}
        </div>
    </div>
);

const GaugeChart: React.FC<{ score: number; isFake: boolean }> = ({ score, isFake }) => {
    const authenticityScore = isFake ? 100 - score : score;
    const color = authenticityScore > 65 ? '#22c55e' : authenticityScore > 35 ? '#eab308' : '#ef4444';
    const rotation = -90 + (authenticityScore / 100) * 180;
    const arcPath = (radius: number, startAngle: number, endAngle: number) => {
        const start = { x: 50 + radius * Math.cos(startAngle * Math.PI / 180), y: 50 + radius * Math.sin(startAngle * Math.PI / 180) };
        const end = { x: 50 + radius * Math.cos(endAngle * Math.PI / 180), y: 50 + radius * Math.sin(endAngle * Math.PI / 180) };
        const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
        return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
    };

    return (
        <div className="relative w-full max-w-xs mx-auto mb-4" style={{ paddingBottom: '50%' }}>
            <svg viewBox="0 0 100 50" className="absolute top-0 left-0 w-full h-full">
                <path d={arcPath(40, -90, 90)} fill="none" stroke="#374151" strokeWidth="8" strokeLinecap="round" />
                <path d={arcPath(40, -90, -90 + (authenticityScore / 100) * 180)} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
                <g transform={`rotate(${rotation} 50 50)`}>
                    <path d="M 50 50 L 50 15" stroke="#e5e7eb" strokeWidth="2" />
                    <circle cx="50" cy="50" r="4" fill="#e5e7eb" />
                </g>
                <text x="10" y="50" textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="bold">Fake</text>
                <text x="90" y="50" textAnchor="middle" fill="#22c55e" fontSize="8" fontWeight="bold">Real</text>
            </svg>
        </div>
    );
};


export const AnalysisResultDisplay: React.FC<AnalysisResultDisplayProps> = ({ result, relatedLinks }) => {
  return (
    <div className="animate-fade-in w-full space-y-6">
      {/* Main Verdict */}
      <div className={`p-4 sm:p-6 rounded-lg text-center ${result.authenticity.isFake ? 'bg-red-900/40 border border-red-700' : 'bg-green-900/40 border border-green-700'}`}>
          <div className="flex justify-center items-center gap-3 mb-2">
            {result.authenticity.isFake ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            )}
            <h2 className="text-2xl sm:text-3xl font-bold">{result.authenticity.isFake ? 'Likely False / Misinformation' : 'Likely Authentic'}</h2>
          </div>
          <p className="text-sm text-slate-300">Based on the analysis, the provided text has been assessed with a confidence score of {result.authenticity.confidenceScore}%.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Authenticity Details */}
        <InfoCard title="Authenticity Details" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}>
            <GaugeChart score={result.authenticity.confidenceScore} isFake={result.authenticity.isFake} />
            <p className="text-center font-semibold text-lg -mt-4 mb-4">{result.authenticity.isFake ? "Leaning False" : "Leaning Authentic"}</p>
            <h4 className="font-semibold text-slate-100 mb-2">Reasoning:</h4>
            <p className="text-slate-300 text-sm">{result.authenticity.reasoning}</p>
        </InfoCard>

        {/* Manipulation Analysis */}
        <InfoCard title="Manipulation Analysis" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>}>
            <div className={`p-4 rounded-lg mb-4 ${result.manipulation.isManipulative ? 'bg-yellow-900/30' : 'bg-slate-700/50'}`}>
                <h4 className="font-bold text-lg">{result.manipulation.isManipulative ? 'Manipulation Detected' : 'Appears Neutral'}</h4>
            </div>
            <h4 className="font-semibold text-slate-100 mb-2">Reasoning:</h4>
            <p className="text-slate-300 text-sm mb-4">{result.manipulation.reasoning}</p>
            {result.manipulation.techniques.length > 0 && (
                <div>
                  <h4 className="font-semibold text-slate-100 mb-2">Detected Techniques:</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.manipulation.techniques.map(tech => (
                      <span key={tech} className="px-2.5 py-1 text-sm font-medium rounded-full bg-yellow-500/10 text-yellow-300 border border-yellow-500/30">{tech}</span>
                    ))}
                  </div>
                </div>
              )}
        </InfoCard>
      </div>

       {/* Summary Card */}
       <InfoCard title="Summary & News Type" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" /></svg>}>
            <span className="inline-block px-3 py-1 text-sm font-semibold rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 mb-3">{result.newsType}</span>
            <p>{result.summary}</p>
       </InfoCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Key Insights */}
        <InfoCard title="Key Insights" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}>
            <ul className="list-disc list-inside space-y-2 text-slate-300">
                {result.keyInsights.map((insight, index) => <li key={index}>{insight}</li>)}
            </ul>
        </InfoCard>

        {/* Expected Impacts */}
        <InfoCard title="Expected Impacts" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}>
            <ul className="list-disc list-inside space-y-2 text-slate-300">
                {result.expectedImpacts.map((impact, index) => <li key={index}>{impact}</li>)}
            </ul>
        </InfoCard>
      </div>

      {/* Related Links */}
      {relatedLinks && relatedLinks.length > 0 && (
        <InfoCard title="Related News & Sources" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>}>
          <ul className="space-y-3">
            {relatedLinks.map((link, index) => (
              <li key={index}>
                <a 
                  href={link.uri} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start gap-3 text-cyan-400 hover:text-cyan-300 hover:underline transition-colors duration-200"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  <span>{link.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </InfoCard>
      )}
    </div>
  );
};