
import React from 'react';
import { ImageIcon, DownloadIcon, ErrorIcon } from './icons';

interface WallpaperDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
  prompt: string;
}

const LoadingState: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
    <div className="relative w-24 h-24 mb-4">
      <div className="absolute inset-0 bg-indigo-500 rounded-full animate-ping opacity-50"></div>
      <div className="relative bg-slate-700 rounded-full w-full h-full flex items-center justify-center">
        <ImageIcon className="w-12 h-12 text-indigo-400" />
      </div>
    </div>
    <p className="text-xl font-semibold text-slate-200">Generating your masterpiece...</p>
    <p className="text-slate-400 mt-2">The AI is working its magic. This might take a moment.</p>
  </div>
);

const InitialState: React.FC = () => (
  <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
    <ImageIcon className="w-20 h-20 text-slate-600 mb-4" />
    <p className="text-xl font-semibold text-slate-400">Your AI wallpaper will appear here</p>
    <p className="text-slate-500 mt-2">Enter a description and click "Generate" to begin.</p>
  </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
        <ErrorIcon className="w-20 h-20 text-red-500 mb-4" />
        <p className="text-xl font-semibold text-red-400">Oops! Something went wrong.</p>
        <p className="text-slate-400 mt-2 max-w-md bg-red-900/30 border border-red-500/50 rounded-lg p-3 text-sm">{message}</p>
    </div>
);


export const WallpaperDisplay: React.FC<WallpaperDisplayProps> = ({ imageUrl, isLoading, error, prompt }) => {
  const getFileName = () => {
    return prompt.substring(0, 50).replace(/[^a-z0-9]/gi, '_').toLowerCase() + '_wallpaper.png';
  };
    
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl w-full flex items-center justify-center min-h-[400px] lg:min-h-0 shadow-2xl shadow-slate-950/30 overflow-hidden relative">
      {isLoading && <LoadingState />}
      {!isLoading && error && <ErrorState message={error} />}
      {!isLoading && !error && !imageUrl && <InitialState />}
      {!isLoading && !error && imageUrl && (
        <>
          <img src={imageUrl} alt={prompt} className="object-contain w-full h-full max-h-[80vh] animate-fade-in" />
          <a
            href={imageUrl}
            download={getFileName()}
            className="absolute bottom-4 right-4 bg-slate-900/70 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 backdrop-blur-sm border border-slate-700 hover:bg-slate-800 transition-colors duration-200"
          >
            <DownloadIcon className="w-5 h-5" />
            Download
          </a>
        </>
      )}
    </div>
  );
};
