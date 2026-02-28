import React, { useRef, useEffect } from 'react';
import { PromptAnalysisResult, SongRequest } from '../types';
import { X, Activity, CheckCircle, AlertTriangle, ArrowRight, Stethoscope, Wand2 } from 'lucide-react';

interface PromptDoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAnalyzing: boolean;
  result: PromptAnalysisResult | null;
  onApply: () => void;
  currentRequest?: SongRequest;
}

export const PromptDoctorModal: React.FC<PromptDoctorModalProps> = ({ isOpen, onClose, isAnalyzing, result, onApply, currentRequest }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div 
        ref={modalRef}
        className="bg-slate-900 border border-teal-500/30 w-full max-w-2xl max-h-[90vh] rounded-2xl flex flex-col shadow-[0_0_50px_rgba(20,184,166,0.2)] relative overflow-hidden"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        
        {/* Header - Fixed Height */}
        <div className="p-4 sm:p-5 border-b border-slate-700 bg-slate-900/95 flex justify-between items-center relative z-10 shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-teal-400 flex items-center gap-2">
              <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6" />
              Prompt Doctor (Диагностика)
            </h2>
            <p className="text-[10px] sm:text-xs text-slate-400 mt-1">Автоматический ремонт промпта для Suno v5</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar bg-slate-900/50">
           
           {isAnalyzing && (
             <div className="flex flex-col items-center justify-center h-full min-h-[300px] space-y-6">
                <div className="relative">
                   <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-teal-500 animate-spin"></div>
                   <Activity className="w-8 h-8 text-teal-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-teal-400 font-mono text-sm animate-pulse">Сканирование совместимости v5...</p>
                  <p className="text-slate-500 text-xs">Поиск конфликтов BPM, Жанров и Структуры</p>
                </div>
             </div>
           )}

           {!isAnalyzing && result && (
             <div className="space-y-6 animate-fade-in-up">
                
                {/* Issues List */}
                <div className="bg-red-900/10 border border-red-500/20 rounded-xl p-4">
                   <h3 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2">
                     <AlertTriangle className="w-4 h-4" />
                     Обнаруженные проблемы ({result.issues.length})
                   </h3>
                   {result.issues.length > 0 ? (
                     <ul className="space-y-2">
                       {result.issues.map((issue, idx) => (
                         <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                            <span className="text-red-500 mt-0.5 shrink-0">•</span>
                            {issue}
                         </li>
                       ))}
                     </ul>
                   ) : (
                     <p className="text-xs text-green-400 flex items-center gap-2">
                       <CheckCircle className="w-3 h-3" />
                       Критических проблем не найдено. Промпт выглядит отлично!
                     </p>
                   )}
                </div>

                {/* Fix Explanation */}
                <div className="bg-teal-900/10 border border-teal-500/20 rounded-xl p-4">
                   <h3 className="text-sm font-bold text-teal-400 mb-2 flex items-center gap-2">
                     <Activity className="w-4 h-4" />
                     План лечения (Оптимизация)
                   </h3>
                   <p className="text-xs text-teal-100/80 leading-relaxed">
                     {result.explanation}
                   </p>
                </div>

                {/* Changes Preview (Comparison) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                   <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 opacity-60">
                      <div className="font-bold text-slate-500 mb-2 border-b border-slate-700 pb-1">Было (Ваш запрос):</div>
                      <div className="space-y-1.5 font-mono">
                        {currentRequest && (
                           <>
                             <div className="flex justify-between"><span>BPM:</span> <span>{currentRequest.bpm}</span></div>
                             <div className="flex justify-between"><span>Блоки:</span> <span>{currentRequest.structure.length}</span></div>
                             <div className="flex justify-between"><span>Жанр:</span> <span className="truncate max-w-[100px]">{currentRequest.primaryGenre === 'Custom' ? 'Custom' : currentRequest.primaryGenre}</span></div>
                           </>
                        )}
                        {!currentRequest && <div>Нет данных</div>}
                      </div>
                   </div>
                   <div className="bg-teal-900/20 p-3 rounded-lg border border-teal-500/30 shadow-lg shadow-teal-900/20">
                      <div className="font-bold text-teal-400 mb-2 border-b border-teal-500/30 pb-1 flex items-center gap-2">
                        <Wand2 className="w-3 h-3"/> Станет (Auto Fix):
                      </div>
                      <div className="space-y-1.5 text-teal-100 font-mono">
                        <div className="flex justify-between"><span>BPM:</span> <span className="font-bold">{result.fixedRequest?.bpm || 'N/A'}</span></div>
                        <div className="flex justify-between"><span>Блоки:</span> <span className="font-bold">{result.fixedRequest?.structure?.length || 0}</span></div>
                        
                        {/* Genre Display Logic */}
                        <div className="flex flex-col pt-1">
                           <div className="flex justify-between">
                              <span className="text-teal-400/80">Стиль:</span> 
                              <span className="font-bold">
                                {result.fixedRequest?.primaryGenre === 'Custom' ? 'Custom Style DNA' : result.fixedRequest?.primaryGenre}
                              </span>
                           </div>
                           {/* Show detailed Custom Genre if present */}
                           {result.fixedRequest?.primaryGenre === 'Custom' && result.fixedRequest?.customGenre && (
                             <div className="mt-1 text-[10px] bg-teal-950/50 p-1.5 rounded border border-teal-500/20 text-teal-200 leading-snug">
                               "{result.fixedRequest.customGenre}"
                             </div>
                           )}
                        </div>

                      </div>
                   </div>
                </div>

             </div>
           )}

        </div>

        {/* Footer Actions - Fixed Height */}
        <div className="p-4 border-t border-slate-700 bg-slate-900 flex justify-end gap-3 shrink-0">
           <button 
             onClick={onClose}
             className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors w-full sm:w-auto"
           >
             Отмена
           </button>
           {!isAnalyzing && result && (
             <button 
               onClick={onApply}
               className="px-6 py-3 bg-teal-600 hover:bg-teal-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40 flex items-center justify-center gap-2 w-full sm:w-auto"
             >
               <Wand2 className="w-4 h-4" />
               Исправить автоматически
             </button>
           )}
        </div>
      </div>
    </div>
  );
};