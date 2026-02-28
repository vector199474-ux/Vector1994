
import React, { useState, useEffect, useRef } from 'react';
import { SongRequest, SongResponse, AppStatus, Preset } from './types';
import { DEFAULT_STRUCTURE, DEFAULT_REQUEST } from './constants';
import { generateSong, generateCoverArtPrompt } from './services/geminiService';
import { InputForm } from './components/InputForm';
import { ResultCard } from './components/ResultCard';
import { HistoryPanel } from './components/HistoryPanel';
import { HelpModal } from './components/HelpModal';
import { AudioWaveform, Zap, Music2, Menu, Edit3, FileText, BookOpen, Download, Upload } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  
  // Mobile View State
  const [mobileTab, setMobileTab] = useState<'editor' | 'result'>('editor');

  // Resizable Sidebar State
  const [sidebarWidth, setSidebarWidth] = useState(450);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      // Limit width between 350px and 60% of window width
      const newWidth = Math.max(350, Math.min(e.clientX, window.innerWidth * 0.6));
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // History State
  const [history, setHistory] = useState<SongResponse[]>(() => {
    try {
      const saved = localStorage.getItem('suno-history');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn("Failed to load history", e);
      return [];
    }
  });

  // Presets State (Package 8)
  const [presets, setPresets] = useState<Preset[]>(() => {
    try {
      const saved = localStorage.getItem('suno-presets');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn("Failed to load presets", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('suno-history', JSON.stringify(history));
    } catch (e) {
      console.warn("LocalStorage full or error", e);
      // Optional: Clear oldest if full, but slice(0,10) should handle it mostly.
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('suno-presets', JSON.stringify(presets));
    } catch (e) {
       console.warn("LocalStorage full or error", e);
    }
  }, [presets]);

  // Request State
  const [request, setRequest] = useState<SongRequest>(DEFAULT_REQUEST);

  const [response, setResponse] = useState<SongResponse | null>(null);

  const handleGenerate = async () => {
    setStatus(AppStatus.LOADING);
    setError(null);
    setMobileTab('result'); // Auto switch to result on mobile
    try {
      const data = await generateSong(request);
      setResponse(data);
      setHistory(prev => [data, ...prev].slice(0, 10)); // Keep last 10
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setStatus(AppStatus.ERROR);
      setError('Ошибка генерации. Проверьте API ключ.');
    }
  };

  const handleGenerateCover = async (song: SongResponse) => {
    try {
       const prompt = await generateCoverArtPrompt(song);
       const updatedResponse = { ...song, coverArtPrompt: prompt };
       setResponse(updatedResponse);
       // Update history as well
       setHistory(prev => prev.map(item => item.id === song.id ? updatedResponse : item));
    } catch (e) {
      console.error("Failed to generate cover", e);
    }
  };

  const handleSelectFromHistory = (item: SongResponse) => {
    setResponse(item);
    setRequest(item.request);
    setStatus(AppStatus.SUCCESS);
    setShowHistory(false);
    setMobileTab('result'); // Auto switch to result on mobile
  };

  const handleSavePreset = (name: string) => {
    const newPreset: Preset = {
      id: crypto.randomUUID(),
      name,
      request
    };
    setPresets(prev => [...prev, newPreset]);
  };

  const handleLoadPreset = (preset: Preset) => {
    setRequest(preset.request);
    setMobileTab('editor'); // Switch back to editor to see loaded settings
  };

  const handleReset = () => {
    setRequest(DEFAULT_REQUEST);
  };

  const clearHistory = () => setHistory([]);

  const handleExportProject = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(request, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `suno_project_${new Date().getTime()}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportProject = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedRequest = JSON.parse(e.target?.result as string);
          // Basic validation
          if (importedRequest && typeof importedRequest === 'object' && 'genre' in importedRequest) {
            setRequest(importedRequest);
            setMobileTab('editor');
          } else {
            alert("Неверный формат файла проекта.");
          }
        } catch (error) {
          console.error("Error parsing project file:", error);
          alert("Ошибка при чтении файла проекта.");
        }
      };
      reader.readAsText(file);
    }
    // Reset input so the same file can be selected again
    if (event.target) {
        event.target.value = '';
    }
  };

  return (
    <div className="h-[100dvh] bg-transparent text-slate-100 flex flex-col overflow-hidden relative selection:bg-fuchsia-500/30">
      
      {/* Background is now handled by index.html */}
      
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/50 backdrop-blur-lg z-50 shrink-0 relative">
        <div className="w-full px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-fuchsia-500/20 shrink-0">
              <AudioWaveform className="text-white w-6 h-6" />
            </div>
            <div className="hidden xs:block">
              <h1 className="text-xl font-bold tracking-tight text-white leading-none truncate">
                SUNO <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">GENIUS</span>
              </h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em]">PRO Architect v5</p>
            </div>
          </div>
          
          {/* Mobile View Switcher (Visible only on small screens) */}
          <div className="flex md:hidden bg-slate-800/80 rounded-lg p-1 border border-slate-700/50">
            <button
              onClick={() => setMobileTab('editor')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 transition-all ${
                mobileTab === 'editor' 
                  ? 'bg-slate-700 text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Edit3 className="w-3 h-3" />
              Редактор
            </button>
            <button
              onClick={() => setMobileTab('result')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold flex items-center gap-1 transition-all ${
                mobileTab === 'result' 
                  ? 'bg-gradient-to-r from-cyan-600/80 to-blue-600/80 text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <FileText className="w-3 h-3" />
              Итог
            </button>
          </div>

          <div className="flex items-center gap-2">
             <div className="hidden md:flex items-center gap-2 mr-2">
               <button
                 onClick={handleExportProject}
                 className="p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-full border border-slate-700 hover:border-cyan-500 transition-all"
                 title="Экспорт проекта"
               >
                 <Download className="w-4 h-4" />
               </button>
               <label className="p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-full border border-slate-700 hover:border-fuchsia-500 transition-all cursor-pointer" title="Импорт проекта">
                 <Upload className="w-4 h-4" />
                 <input type="file" accept=".json" className="hidden" onChange={handleImportProject} />
               </label>
             </div>
             <button
                onClick={() => setShowHelp(true)}
                className="hidden md:flex p-2 text-slate-400 hover:text-white bg-slate-800/50 rounded-full border border-slate-700 hover:border-cyan-500 transition-all"
                title="Руководство пользователя"
             >
                <BookOpen className="w-5 h-5" />
             </button>
             
             <button 
               onClick={() => setShowHistory(!showHistory)}
               className="md:hidden p-2 text-slate-400 hover:text-white"
             >
               <Menu className="w-6 h-6" />
             </button>
             <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-500 border border-slate-800 px-3 py-1 rounded-full">
               <Zap className="w-3 h-3 text-yellow-400" />
               <span>Gemini 3.1 Pro</span>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden relative z-10">
        
        {/* Left Column: Input (Scrollable) */}
        {/* Logic: On Mobile, show ONLY if mobileTab is 'editor'. On Desktop, ALWAYS show (md:flex) */}
        <div 
          className={`
            w-full p-4 overflow-hidden h-full flex-col shrink-0 border-r border-white/5 bg-slate-900/30
            ${mobileTab === 'editor' ? 'flex' : 'hidden md:flex'}
          `}
          style={{ width: window.innerWidth >= 768 ? `${sidebarWidth}px` : '100%' }}
        >
           <InputForm 
             request={request} 
             onChange={setRequest} 
             onSubmit={handleGenerate} 
             isLoading={status === AppStatus.LOADING}
             onSavePreset={handleSavePreset}
             presets={presets}
             onLoadPreset={handleLoadPreset}
             onReset={handleReset}
           />
           {status === AppStatus.ERROR && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-200 text-sm">
                {error}
              </div>
            )}
        </div>

        {/* Splitter (Desktop Only) */}
        <div
          className="hidden md:block w-2 bg-transparent hover:bg-cyan-500/30 cursor-col-resize transition-colors z-20 shrink-0 relative"
          onMouseDown={() => setIsDragging(true)}
        >
          {/* Visual indicator line */}
          <div className={`absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 transition-colors ${isDragging ? 'bg-cyan-400' : 'bg-slate-700'}`} />
        </div>

        {/* Middle Column: Output */}
        {/* Logic: On Mobile, show ONLY if mobileTab is 'result'. On Desktop, ALWAYS show (md:block) */}
        <div className={`
            flex-1 p-4 md:p-8 overflow-y-auto custom-scrollbar relative
            ${mobileTab === 'result' ? 'block' : 'hidden md:block'}
        `}>
          
          {status === AppStatus.IDLE && (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-3xl p-8 text-center opacity-50 bg-slate-900/50 backdrop-blur-sm">
              <Music2 className="w-24 h-24 mb-4 opacity-20" />
              <h3 className="text-2xl font-bold text-slate-500 mb-2">Студия звукозаписи</h3>
              <p className="max-w-xs text-sm text-slate-400 mb-6">Настройте параметры трека, затем перейдите в этот экран для результата.</p>
              <button 
                onClick={() => setShowHelp(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-cyan-400 font-bold transition-all border border-slate-700 hover:border-cyan-500"
              >
                <BookOpen className="w-4 h-4" />
                Как пользоваться?
              </button>
            </div>
          )}

          {status === AppStatus.LOADING && (
            <div className="h-full flex flex-col items-center justify-center space-y-8 animate-pulse">
              <div className="w-32 h-32 rounded-full border-4 border-slate-800 border-t-cyan-500 animate-spin"></div>
              <div className="text-center space-y-2">
                <p className="text-cyan-400 font-mono animate-bounce text-lg">Анализ структуры...</p>
                <p className="text-fuchsia-400 font-mono animate-bounce delay-100 text-sm">Оркестровка инструментов...</p>
              </div>
            </div>
          )}

          {status === AppStatus.SUCCESS && response && (
             <div className="h-full max-w-3xl mx-auto">
                <ResultCard 
                  response={response} 
                  onRegenerate={handleGenerate} 
                  onGenerateCover={handleGenerateCover}
                />
             </div>
          )}
        </div>

        {/* Right Column: History (Desktop & Mobile Overlay) */}
        <div className={`${showHistory ? 'absolute inset-0 z-40 bg-slate-900' : 'hidden'} md:relative md:block md:w-64 lg:w-72 shrink-0 transition-all`}>
           <HistoryPanel 
             history={history} 
             onSelect={handleSelectFromHistory} 
             onClear={clearHistory}
           />
           {showHistory && (
             <button 
               onClick={() => setShowHistory(false)}
               className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full md:hidden text-slate-400 hover:text-white"
             >
               ✕
             </button>
           )}
        </div>
        
        {/* Help Modal */}
        {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}

      </main>
    </div>
  );
};

export default App;
