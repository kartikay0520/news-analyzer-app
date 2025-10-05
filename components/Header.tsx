
import React from 'react';

const BrainIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.874 15.126a2.94 2.94 0 01-.45-2.072 2.94 2.94 0 01.45-2.072c.429-.556.714-1.257.714-2.032 0-.775-.285-1.476-.714-2.032a2.94 2.94 0 01-.45-2.072 2.94 2.94 0 01.45-2.072M19.126 8.874a2.94 2.94 0 01.45 2.072 2.94 2.94 0 01-.45 2.072c-.429.556-.714 1.257-.714 2.032 0 .775.285 1.476.714 2.032a2.94 2.94 0 01.45 2.072 2.94 2.94 0 01-.45 2.072M6.375 5.625a2.25 2.25 0 01-1.312-4.045 2.25 2.25 0 01.07-4.228M17.625 18.375a2.25 2.25 0 011.313 4.045 2.25 2.25 0 01-.07 4.228M12 21.75c-4.432 0-8.11-3.693-8.11-8.25s3.678-8.25 8.11-8.25 8.11 3.693 8.11 8.25S16.432 21.75 12 21.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75v18" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex justify-center items-center gap-4 mb-2">
        <BrainIcon />
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">
          ML Project: News Authenticity Analyzer
        </h1>
      </div>
      <p className="text-slate-400 mt-2 text-lg">
        A showcase of applying Large Language Models for complex text analysis.
      </p>
    </header>
  );
};