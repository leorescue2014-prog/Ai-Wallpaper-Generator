
import React from 'react';
import { AspectRatio, aspectRatios } from '../types';
import { SparklesIcon, AspectRatioIcon } from './icons';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  prompt,
  setPrompt,
  onSubmit,
  isLoading,
  aspectRatio,
  setAspectRatio,
}) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 h-full flex flex-col shadow-2xl shadow-slate-950/30">
      <div className="flex-grow flex flex-col gap-6">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">
            Describe your wallpaper
          </label>
          <textarea
            id="prompt"
            rows={5}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A futuristic cyberpunk city at night, rainy with neon lights"
            className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-slate-500"
            disabled={isLoading}
          />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
                Aspect Ratio
            </label>
            <div className="grid grid-cols-5 gap-2">
                {aspectRatios.map((ratio) => (
                    <button
                        key={ratio}
                        type="button"
                        onClick={() => setAspectRatio(ratio)}
                        disabled={isLoading}
                        className={`
                            px-3 py-2 text-xs font-semibold rounded-md transition-all duration-200
                            flex flex-col items-center justify-center gap-1 aspect-[3/4]
                            ${
                                aspectRatio === ratio
                                    ? 'bg-indigo-600 text-white ring-2 ring-offset-2 ring-offset-slate-800 ring-indigo-500'
                                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                            }
                            disabled:opacity-50 disabled:cursor-not-allowed
                        `}
                    >
                        <AspectRatioIcon ratio={ratio} className="w-5 h-5" />
                        <span>{ratio}</span>
                    </button>
                ))}
            </div>
        </div>
      </div>
      <div className="mt-6">
        <button
          onClick={onSubmit}
          disabled={isLoading || !prompt}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-all duration-200 disabled:bg-indigo-900/50 disabled:text-slate-400 disabled:cursor-not-allowed transform hover:scale-105 active:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5" />
              Generate
            </>
          )}
        </button>
      </div>
    </div>
  );
};
