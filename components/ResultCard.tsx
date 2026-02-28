
import React, { useState, useEffect } from 'react';
import { SongResponse } from '../types';
import { Copy, Check, RefreshCw, Music2, Tag, Ban, Image as ImageIcon, Download, Globe, ExternalLink, Type, Loader2 } from 'lucide-react';
import { addAccentsToLyrics } from '../services/geminiService';

interface ResultCardProps {
  response: SongResponse;
  onRegenerate: () => void;
  onGenerateCover?: (song: SongResponse) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ response, onRegenerate, onGenerateCover }) => {
  const [copiedStyle, setCopiedStyle] = useState(false);
  const [copiedLyrics, setCopiedLyrics] = useState(false);
  const [copiedNegative, setCopiedNegative] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedTitle, setCopiedTitle] = useState(false);
  const [isGeneratingCover, setIsGeneratingCover] = useState(false);

  const formatLyricsText = (text: string) => {
    if (!text) return text;
    return text
      .replace(/(\[[^\]]+\])/g, '\n\n$1\n') // Add double newlines before tags to separate sections
      .replace(/([.,!?])\s+([A-ZА-ЯЁ])/g, '$1\n$2') // Smart fallback: split long sentences into lines based on punctuation and capital letters
      .replace(/\n{3,}/g, '\n\n') // Clean up excessive newlines (max 2)
      .trim();
  };

  const [currentLyrics, setCurrentLyrics] = useState(formatLyricsText(response.lyrics));
  const [isAccenting, setIsAccenting] = useState(false);
  const [showAccentMenu, setShowAccentMenu] = useState(false);

  useEffect(() => {
    setCurrentLyrics(formatLyricsText(response.lyrics));
  }, [response.lyrics]);

  const hasRussian = /[а-яА-ЯёЁ]/.test(currentLyrics);

  const handleAccent = async (mode: 'acute' | 'capital') => {
    setIsAccenting(true);
    setShowAccentMenu(false);
    try {
      const accented = await addAccentsToLyrics(currentLyrics, mode);
      setCurrentLyrics(formatLyricsText(accented));
    } catch (e) {
      console.error(e);
      alert("Ошибка при расстановке ударений");
    } finally {
      setIsAccenting(false);
    }
  };

  const copyToClipboard = async (text: string, type: 'style' | 'lyrics' | 'negative' | 'cover' | 'prompt' | 'title') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'style') {
        setCopiedStyle(true);
        setTimeout(() => setCopiedStyle(false), 2000);
      } else if (type === 'lyrics') {
        setCopiedLyrics(true);
        setTimeout(() => setCopiedLyrics(false), 2000);
      } else if (type === 'negative') {
        setCopiedNegative(true);
        setTimeout(() => setCopiedNegative(false), 2000);
      } else if (type === 'prompt') {
        setCopiedPrompt(true);
        setTimeout(() => setCopiedPrompt(false), 2000);
      } else if (type === 'title') {
        setCopiedTitle(true);
        setTimeout(() => setCopiedTitle(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleDownload = (format: 'json' | 'txt') => {
    let content = '';
    let filename = `${response.title.replace(/\s+/g, '_')}_${response.id.slice(0,4)}`;
    let type = '';

    if (format === 'json') {
      content = JSON.stringify(response, null, 2);
      filename += '.json';
      type = 'application/json';
    } else {
      content = `Title: ${response.title}
Style: ${response.style}
Negative Prompt: ${response.negativePrompt}
----------------------------------------
${response.lyrics}
`;
      filename += '.txt';
      type = 'text/plain';
    }

    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCoverClick = async () => {
    if (onGenerateCover && !response.coverArtPrompt) {
      setIsGeneratingCover(true);
      await onGenerateCover(response);
      setIsGeneratingCover(false);
    }
  };

  // Style length calculation
  const styleLen = response.style.length;
  const styleLimit = 120;
  const styleProgress = Math.min((styleLen / styleLimit) * 100, 100);
  const styleColor = styleLen > styleLimit ? 'bg-red-500' : styleLen > 100 ? 'bg-yellow-400' : 'bg-green-400';

  const renderLyrics = (lyrics: string) => {
    // Lyrics are already pre-processed by formatLyricsText
    return lyrics.split('\n').map((line, idx) => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return <div key={idx} className="h-4"></div>;

      if (trimmedLine.startsWith('[') && trimmedLine.endsWith(']')) {
        return <div key={idx} className="text-yellow-400 font-bold mt-4 mb-1 bg-slate-900/40 inline-block px-2 rounded font-mono">{trimmedLine}</div>;
      }
      if (trimmedLine.includes('(') && trimmedLine.includes(')')) {
        const parts = trimmedLine.split(/(\(.*\))/g);
        return (
          <div key={idx} className="text-slate-200">
            {parts.map((part, i) => 
              part.startsWith('(') && part.endsWith(')') ? 
                <span key={i} className="text-cyan-400 italic text-xs uppercase tracking-wider">{part}</span> : 
                part
            )}
          </div>
        );
      }
      return <div key={idx} className="text-slate-200 min-h-[1.5rem]">{trimmedLine}</div>;
    });
  };

  return (
    <div className="space-y-6 animate-fade-in-up h-full flex flex-col">
      
      {/* Header & Actions */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 leading-tight">
              {response.title}
            </h2>
            <button
              onClick={() => copyToClipboard(response.title, 'title')}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
              title="Копировать название"
            >
              {copiedTitle ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          <div className="text-xs text-slate-500 mt-1 font-mono">
            ID: {response.id.slice(0, 8)} • {new Date(response.timestamp).toLocaleString()}
          </div>
        </div>

        <div className="flex gap-2">
           <button 
             onClick={() => copyToClipboard(`Title: ${response.title}\nStyle: ${response.style}\n\n${currentLyrics}`, 'prompt')}
             className="px-3 py-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 rounded-lg text-white text-xs font-bold shadow-lg shadow-fuchsia-900/40 transition-all flex items-center gap-2"
             title="Копировать всё для Suno"
           >
             {copiedPrompt ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
             <span className="hidden sm:inline">{copiedPrompt ? 'Скопировано' : 'Скопировать Промпт'}</span>
           </button>
           <button 
             onClick={() => handleDownload('txt')}
             className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white border border-slate-700 transition-all"
             title="Download TXT"
           >
             <Download className="w-4 h-4" />
           </button>
           <button 
             onClick={() => handleDownload('json')}
             className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white border border-slate-700 transition-all"
             title="Download JSON"
           >
             <span className="text-xs font-mono font-bold">JSON</span>
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Style Card */}
        <div className="bg-slate-800/80 border border-fuchsia-500/30 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-fuchsia-500 to-purple-600"></div>
          
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center text-fuchsia-400 font-bold uppercase text-xs tracking-widest">
              <Tag className="w-3 h-3 mr-2" />
              Suno Style Prompt
            </div>
            <button
              onClick={() => copyToClipboard(response.style, 'style')}
              className="text-slate-400 hover:text-white transition-colors"
              title="Копировать стиль"
            >
              {copiedStyle ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          
          <p className="font-mono text-sm text-white break-words leading-relaxed">
            {response.style}
          </p>

          {/* Length Indicator */}
          <div className="mt-4">
            <div className="flex justify-between text-[10px] text-slate-500 mb-1 uppercase font-bold">
              <span>Length</span>
              <span className={styleLen > styleLimit ? 'text-red-400' : ''}>{styleLen} / {styleLimit}</span>
            </div>
            <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
              <div className={`h-full ${styleColor} transition-all duration-500`} style={{ width: `${styleProgress}%` }}></div>
            </div>
          </div>
        </div>

        {/* Negative Prompt Card (if exists) */}
        {response.negativePrompt && (
          <div className="bg-slate-800/80 border border-red-500/30 rounded-2xl p-4 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-500 to-orange-600"></div>
            
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center text-red-400 font-bold uppercase text-xs tracking-widest">
                <Ban className="w-3 h-3 mr-2" />
                Exclude / Negative Prompt
              </div>
              <button
                onClick={() => copyToClipboard(response.negativePrompt, 'negative')}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {copiedNegative ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            
            <p className="font-mono text-sm text-slate-300 break-words leading-relaxed">
              {response.negativePrompt}
            </p>
          </div>
        )}

        {/* Cover Art Section */}
        <div className="bg-slate-800/80 border border-indigo-500/30 rounded-2xl p-4 shadow-lg relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center text-indigo-400 font-bold uppercase text-xs tracking-widest">
              <ImageIcon className="w-3 h-3 mr-2" />
              Cover Art Prompt
            </div>
             {!response.coverArtPrompt && (
               <button 
                 onClick={handleCoverClick}
                 disabled={isGeneratingCover}
                 className="text-[10px] px-2 py-1 bg-indigo-500/20 hover:bg-indigo-500/40 text-indigo-200 rounded border border-indigo-500/30 transition-all flex items-center"
               >
                 {isGeneratingCover ? 'Thinking...' : 'Generate Idea'}
               </button>
             )}
             {response.coverArtPrompt && (
               <button
                onClick={() => copyToClipboard(response.coverArtPrompt!, 'cover')}
                className="text-slate-400 hover:text-white transition-colors"
               >
                 <Copy className="w-4 h-4" />
               </button>
             )}
          </div>
          {response.coverArtPrompt ? (
             <p className="font-mono text-xs text-indigo-100 italic">{response.coverArtPrompt}</p>
          ) : (
            <div className="text-center py-2 text-xs text-slate-500 border border-dashed border-slate-700 rounded">
               {isGeneratingCover ? "ИИ придумывает обложку..." : "Нажмите кнопку, чтобы создать описание для обложки"}
            </div>
          )}
        </div>
      </div>
      
      {/* Sources / Research Citations */}
      {response.sources && response.sources.length > 0 && (
         <div className="bg-blue-900/20 border border-blue-500/30 rounded-2xl p-4 shadow-lg animate-fade-in">
            <div className="flex items-center text-blue-400 font-bold uppercase text-xs tracking-widest mb-3">
              <Globe className="w-3 h-3 mr-2" />
              Источники информации (Web Research)
            </div>
            <div className="flex flex-col gap-2">
               {response.sources.map((source, idx) => (
                  <a 
                    key={idx} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-between bg-slate-900/50 p-2 rounded hover:bg-slate-800 transition-colors border border-slate-700 hover:border-blue-500 group"
                  >
                     <span className="text-xs text-slate-300 truncate font-mono mr-2">{source.title}</span>
                     <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-blue-400 flex-shrink-0" />
                  </a>
               ))}
            </div>
         </div>
      )}

      {/* Lyrics Card */}
      <div className="bg-slate-800/80 border border-cyan-500/30 rounded-2xl shadow-lg relative overflow-hidden flex flex-col flex-1 min-h-[400px]">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-600"></div>
        
        <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-slate-900/30">
          <div className="flex items-center text-cyan-400 font-bold uppercase text-xs tracking-widest">
            <Music2 className="w-3 h-3 mr-2" />
            Lyrics & Voice Map
          </div>
          <div className="flex items-center gap-2">
            {hasRussian && (
              <div className="relative">
                <button 
                  onClick={() => setShowAccentMenu(!showAccentMenu)}
                  disabled={isAccenting}
                  className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium text-slate-300 transition-all border border-slate-700"
                  title="Расставить ударения (только для русского языка)"
                >
                  {isAccenting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Type className="w-3 h-3" />}
                  Ударения
                </button>
                {showAccentMenu && (
                  <div className="absolute right-0 mt-1 w-48 bg-slate-800 border border-slate-600 rounded-lg shadow-xl z-10 overflow-hidden">
                    <button onClick={() => handleAccent('acute')} className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">знáком (á, ó)</button>
                    <button onClick={() => handleAccent('capital')} className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-colors">зАглавными (А, О)</button>
                  </div>
                )}
              </div>
            )}
            <button
              onClick={() => copyToClipboard(currentLyrics, 'lyrics')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-xs font-medium text-white transition-all border border-slate-600"
            >
              {copiedLyrics ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedLyrics ? 'Скопировано' : 'Копировать'}
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto font-medium leading-relaxed font-mono text-sm custom-scrollbar flex-1">
           {renderLyrics(currentLyrics)}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onRegenerate}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs hover:underline"
        >
          <RefreshCw className="w-3 h-3" />
          Пересоздать
        </button>
      </div>
    </div>
  );
};
