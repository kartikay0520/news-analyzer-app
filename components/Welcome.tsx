
import React from 'react';

const Feature: React.FC<{ title: string; description: string; icon: React.ReactNode }> = ({ title, description, icon }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            {icon}
        </div>
        <div>
            <h4 className="font-semibold text-slate-100">{title}</h4>
            <p className="text-slate-400">{description}</p>
        </div>
    </div>
);

export const Welcome: React.FC = () => {
    return (
        <div className="text-center p-8 bg-slate-800/30 border border-slate-700/50 rounded-lg">
            <h2 className="text-2xl font-bold text-slate-100">Project Overview: An ML-Powered News Analyzer</h2>
            <p className="mt-2 text-slate-400">This project demonstrates experience in leveraging Machine Learning—specifically Google's Gemini LLM—to build a practical, AI-driven application for combating misinformation.</p>
            <div className="mt-8 text-left">
                <h3 className="text-lg font-semibold text-slate-200 mb-4 text-center">Key ML-Driven Features:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <Feature
                        title="Authenticity Check"
                        description="Determine if an article is likely real or fake, with a confidence score."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    />
                    <Feature
                        title="Manipulation Detection"
                        description="Identify common manipulation tactics like emotional language and loaded questions."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>}
                    />
                    <Feature
                        title="Key Insights & Summarization"
                        description="Utilize NLP to extract the most important takeaways and summaries from the text."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}
                    />
                    <Feature
                        title="Web-Grounded Analysis"
                        description="Leverage Google Search via the Gemini API to find related sources and ground the analysis."
                        icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9V3m-3.379 3.379A3 3 0 0112 3v9m0 0a3 3 0 01-3.379 2.621" /></svg>}
                    />
                </div>
            </div>
        </div>
    );
};