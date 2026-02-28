
import React from 'react';
import { SongResponse } from '../types';
import { Clock, Play, ChevronRight, Trash2 } from 'lucide-react';

interface HistoryPanelProps {
  history: SongResponse[];
  onSelect: (item: SongResponse) => void;
  onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, onClear }) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-slate-800/30 backdrop-blur border-l border-white/5 h-full overflow-y-auto p-4 custom-scrollbar">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center">
          <Clock className="w-4 h-4 mr-2" />
          История
        </h3>
        <button onClick={onClear} className="text-xs text-slate-500 hover:text-red-400 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="w-full text-left group bg-slate-900/50 hover:bg-slate-800 border border-slate-700 hover:border-fuchsia-500/30 rounded-xl p-3 transition-all"
          >
            <div className="flex justify-between items-start mb-1">
              <span className="font-bold text-sm text-slate-200 line-clamp-1 group-hover:text-fuchsia-400 transition-colors">
                {item.title}
              </span>
              <span className="text-[10px] text-slate-600 whitespace-nowrap ml-2">
                {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </span>
            </div>
            <div className="text-xs text-slate-500 line-clamp-2 font-mono mb-2">
              {item.style}
            </div>
            <div className="flex items-center text-[10px] text-cyan-600 group-hover:text-cyan-400">
              Загрузить <ChevronRight className="w-3 h-3 ml-1" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
