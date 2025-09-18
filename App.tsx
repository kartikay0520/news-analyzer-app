import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { NewsInput } from './components/NewsInput';
import { AnalysisResultDisplay } from './components/AnalysisResultDisplay';
import { Loader } from './components/Loader';
import { Welcome } from './components/Welcome';
import { analyzeNewsArticle } from './services/geminiService';
import type { AnalysisResult, RelatedLink } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [relatedLinks, setRelatedLinks] = useState<RelatedLink[] | null>(null);

  const handleAnalyze = useCallback(async (newsText: string) => {
    if (!newsText.trim()) {
      setError("Please enter some news text to analyze.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setRelatedLinks(null);

    try {
      const { analysis, links } = await analyzeNewsArticle(newsText);
      setAnalysisResult(analysis);
      setRelatedLinks(links);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze the news. The AI model might be unavailable or the request failed. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <Header />
        <main className="mt-8">
          <NewsInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          
          <div className="mt-8 min-h-[300px]">
            {isLoading && <Loader />}
            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center">
                <p className="font-semibold">Analysis Error</p>
                <p>{error}</p>
              </div>
            )}
            {analysisResult && <AnalysisResultDisplay result={analysisResult} relatedLinks={relatedLinks} />}
            {!isLoading && !error && !analysisResult && <Welcome />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
