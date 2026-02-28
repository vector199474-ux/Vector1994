import React, { useRef, memo, useMemo } from 'react';
import { StructureItem, StructureBlockType, EnergyLevel } from '../types';
import { STRUCTURE_BLOCK_TYPES, VOICE_PRESETS, SOLO_INSTRUMENTS_LIST, ATMOSPHERIC_SOUNDS_LIST, BLOCK_LABELS } from '../constants';
import { Plus, X, ArrowUp, ArrowDown, Layers, Mic2, Music, Zap, CloudDrizzle, AlignLeft, VolumeX, BarChart2, MousePointerClick } from 'lucide-react';

interface StructureBuilderProps {
  structure: StructureItem[];
  onChange: (newStructure: StructureItem[]) => void;
  genre?: string; // New prop for context awareness
  bpm?: number;
}

export const StructureBuilder: React.FC<StructureBuilderProps> = memo(({ structure, onChange, genre = 'Pop', bpm = 120 }) => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Filter instruments based on Genre Context
  const filteredInstruments = useMemo(() => {
    const g = genre.toLowerCase();
    
    // HIP-HOP / RAP / TRAP Context
    if (g.includes('rap') || g.includes('hip-hop') || g.includes('trap') || g.includes('drill') || g.includes('phonk') || g.includes('grime')) {
       return SOLO_INSTRUMENTS_LIST.filter(i => 
          i.category === 'Электроника' || 
          i.value === 'Piano' || 
          i.value === 'Saxophone' || 
          i.value === 'Bass Guitar' ||
          i.value === 'Violin' // Occasional classical samples
       );
    }

    // ROCK / METAL Context
    if (g.includes('rock') || g.includes('metal') || g.includes('punk') || g.includes('grunge')) {
       return SOLO_INSTRUMENTS_LIST.filter(i => 
          i.category === 'Рок / Метал' || 
          i.category === 'Классика' // Symphonic metal
       );
    }

    // ELECTRONIC / EDM Context
    if (g.includes('electronic') || g.includes('house') || g.includes('techno') || g.includes('dubstep') || g.includes('trance')) {
       return SOLO_INSTRUMENTS_LIST.filter(i => 
          i.category === 'Электроника' || 
          i.value === 'Piano' || 
          i.value === 'Saxophone'
       );
    }

    // FOLK / ACOUSTIC Context
    if (g.includes('folk') || g.includes('acoustic') || g.includes('country') || g.includes('bard')) {
       return SOLO_INSTRUMENTS_LIST.filter(i => 
          i.category === 'Фолк / Этника' || 
          i.value === 'Acoustic Guitar' || 
          i.value === 'Violin' ||
          i.value === 'Piano'
       );
    }

    // Default: Show mostly everything but maybe sort commonly used ones first
    return SOLO_INSTRUMENTS_LIST;
  }, [genre]);

  const estimatedDurationMinutes = useMemo(() => {
    let totalBeats = 0;
    structure.forEach(block => {
      switch(block.type) {
        case 'Intro': totalBeats += 16; break;
        case 'Verse': totalBeats += 32; break;
        case 'Chorus': totalBeats += 32; break;
        case 'Pre-Chorus': totalBeats += 16; break;
        case 'Bridge': totalBeats += 16; break;
        case 'Solo': totalBeats += 16; break;
        case 'Outro': totalBeats += 16; break;
        case 'Drop': totalBeats += 32; break;
        case 'Hook': totalBeats += 16; break;
        case 'Breakdown': totalBeats += 16; break;
        case 'Build Up': totalBeats += 16; break;
        case 'Instrumental': totalBeats += 32; break;
        default: totalBeats += 16; break;
      }
    });
    return (totalBeats / bpm).toFixed(1);
  }, [structure, bpm]);

  const addBlock = (type: StructureBlockType) => {
    // Smart default for Solo instrument
    let defaultDetails = '';
    if (type === 'Solo') {
       if (filteredInstruments.length > 0) {
          defaultDetails = filteredInstruments[0].value;
       } else {
          defaultDetails = 'Electric Guitar';
       }
    }
    
    // Smart default for Atmosphere
    if (type === 'Atmosphere') {
       defaultDetails = 'Rainstorm'; // Safe default
    }

    onChange([...structure, { id: crypto.randomUUID(), type, voice: 'Default', energy: 'Mid', details: defaultDetails }]);
  };

  const removeBlock = (index: number) => {
    const newStruct = [...structure];
    newStruct.splice(index, 1);
    onChange(newStruct);
  };

  const updateBlock = (index: number, field: keyof StructureItem, value: any) => {
    const newStruct = [...structure];
    (newStruct[index] as any)[field] = value;
    onChange(newStruct);
  };

  const cycleEnergy = (index: number) => {
    const current = structure[index].energy || 'Mid';
    const next: Record<EnergyLevel, EnergyLevel> = { 
      'Mid': 'High', 
      'High': 'Low', 
      'Low': 'Mid' 
    };
    updateBlock(index, 'energy', next[current]);
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) || 
      (direction === 'down' && index === structure.length - 1)
    ) return;

    const newStruct = [...structure];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newStruct[index], newStruct[targetIndex]] = [newStruct[targetIndex], newStruct[index]];
    onChange(newStruct);
  };

  const scrollToBlock = (index: number) => {
    itemRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Helper for Visual Timeline
  const getBlockVisuals = (type: StructureBlockType, energy: EnergyLevel = 'Mid') => {
    let widthClass = 'flex-[2]'; // Standard width
    let colorClass = 'bg-slate-700 border-slate-600';

    // Width Logic
    if (['Intro', 'Outro', 'Bridge', 'Pre-Chorus', 'Build Up'].includes(type)) widthClass = 'flex-[1.5]';
    if (['Drop', 'Bass Drop', 'Chorus', 'Solo'].includes(type)) widthClass = 'flex-[2.5]'; // Wide
    if (['Break', 'Breakdown', 'Silence', 'Transition', 'Fade Out', 'Atmosphere'].includes(type)) widthClass = 'flex-1'; // Narrow

    // Color Logic
    if (['Chorus', 'Hook'].includes(type)) colorClass = 'bg-fuchsia-600/80 border-fuchsia-400';
    if (['Verse'].includes(type)) colorClass = 'bg-blue-600/60 border-blue-400';
    if (['Drop', 'Bass Drop', 'Build Up'].includes(type)) colorClass = 'bg-yellow-600/80 border-yellow-400';
    if (['Intro', 'Outro'].includes(type)) colorClass = 'bg-slate-600 border-slate-400';
    if (['Atmosphere'].includes(type)) colorClass = 'bg-teal-600/60 border-teal-400';
    if (['Solo'].includes(type)) colorClass = 'bg-pink-600/70 border-pink-400';
    if (['Bridge', 'Pre-Chorus'].includes(type)) colorClass = 'bg-indigo-600/60 border-indigo-400';

    // Energy Overlay (Opacity modification or Border)
    if (energy === 'High') colorClass += ' ring-1 ring-white/50 brightness-110';
    if (energy === 'Low') colorClass += ' opacity-70';

    return { widthClass, colorClass };
  };

  // Grouping logic for Add Buttons
  const standardBlocks = ['Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Bridge', 'Outro', 'Hook', 'Instrumental', 'Interlude'];
  const dynamicBlocks = ['Drop', 'Bass Drop', 'Pre-Drop', 'Build Up', 'Break', 'Breakdown', 'Transition', 'Fade Out', 'Big Finish'];
  const specialBlocks = ['Solo', 'Atmosphere', 'Silence', 'Spoken Word', 'Dialogue', 'News Report'];

  return (
    <div className="space-y-4">
      
      {/* --- NEW: Visual Timeline (DAW Style) --- */}
      {structure.length > 0 && (
        <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-700/50 mb-2">
          <div className="flex justify-between text-[10px] text-slate-500 font-mono mb-1 px-1 uppercase tracking-wider">
             <span>Start</span>
             <span>Timeline Visualization</span>
             <span>End</span>
          </div>
          <div className="flex w-full h-10 gap-0.5 overflow-hidden rounded-lg bg-slate-800 relative">
             {structure.map((item, idx) => {
               const { widthClass, colorClass } = getBlockVisuals(item.type, item.energy);
               return (
                 <div
                   key={item.id}
                   onClick={() => scrollToBlock(idx)}
                   className={`${widthClass} ${colorClass} h-full border-r border-black/20 relative group cursor-pointer hover:brightness-125 transition-all flex items-center justify-center`}
                   title={`${idx + 1}. ${BLOCK_LABELS[item.type] || item.type}`}
                 >
                    <span className="text-[9px] font-bold text-white/90 drop-shadow-md truncate px-0.5 pointer-events-none">
                       {item.type.slice(0, 4)}
                    </span>
                    {/* Hover Tooltip */}
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-black/90 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 pointer-events-none transition-opacity">
                       {idx + 1}. {BLOCK_LABELS[item.type]}
                    </div>
                 </div>
               );
             })}
          </div>
        </div>
      )}

      <label className="text-sm font-medium text-slate-300 flex items-center justify-between">
        <div className="flex items-center">
          <Layers className="w-4 h-4 mr-2 text-fuchsia-400" /> 
          <span>Аранжировка & Вокал</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-cyan-400 border border-slate-700" title="Примерная длительность на основе BPM и блоков">~{estimatedDurationMinutes} мин</span>
           {genre && <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 border border-slate-700">Auto-Filter: {genre}</span>}
           <span className="text-[10px] text-slate-500 uppercase tracking-wider hidden sm:inline">Arranger v5 Pro</span>
        </div>
      </label>

      {/* Active Structure List */}
      <div className="space-y-2 bg-slate-900/50 p-3 rounded-xl min-h-[100px] border border-slate-700/50 max-h-[500px] overflow-y-auto custom-scrollbar">
        {structure.length === 0 && (
          <div className="text-center text-slate-500 text-sm py-8 border-2 border-dashed border-slate-800 rounded-lg flex flex-col items-center gap-2">
            <MousePointerClick className="w-8 h-8 opacity-50" />
            <span>Структура пуста. Начните с Intro или Verse.</span>
          </div>
        )}
        {structure.map((item, idx) => {
          const energy = item.energy || 'Mid';
          const energyColor = 
            energy === 'High' ? 'text-orange-500 bg-orange-900/20 border-orange-500/50' : 
            energy === 'Low' ? 'text-blue-400 bg-blue-900/20 border-blue-500/50' : 
            'text-slate-500 bg-slate-800 border-slate-600 hover:text-slate-300';
          
          return (
          <div 
            key={item.id} 
            ref={(el) => { itemRefs.current[idx] = el; }}
            className="flex flex-col sm:flex-row sm:items-center gap-2 bg-slate-800 border border-slate-600 p-2 rounded-lg animate-fade-in group hover:border-fuchsia-500/50 transition-colors"
          >
            
            {/* Index & Type Display (Russian Label) */}
            <div className="flex items-center gap-2 min-w-[160px]">
              <div className="w-6 h-6 flex items-center justify-center bg-slate-700 rounded-full text-xs text-slate-400 font-mono shrink-0 cursor-grab active:cursor-grabbing">
                {idx + 1}
              </div>
              <div className={`font-mono font-bold text-sm truncate ${
                ['Drop', 'Bass Drop', 'Build Up', 'Break', 'Breakdown', 'Transition'].includes(item.type) 
                  ? 'text-yellow-400' 
                  : item.type === 'Atmosphere' 
                  ? 'text-teal-400'
                  : item.type === 'Solo'
                  ? 'text-fuchsia-400'
                  : 'text-slate-200'
              }`}>
                {BLOCK_LABELS[item.type] || `[${item.type}]`}
              </div>
            </div>

            <div className="flex flex-1 flex-wrap gap-2 items-center">
              
              {/* Voice Selector */}
              {!['Drop', 'Bass Drop', 'Pre-Drop', 'Build Up', 'Break', 'Breakdown', 'Silence', 'Transition', 'Atmosphere', 'Instrumental', 'Fade Out', 'Big Finish'].includes(item.type) && (
                <div className="flex items-center gap-1">
                  <Mic2 className={`w-3 h-3 ${item.voice !== 'Default' ? 'text-cyan-400' : 'text-slate-600'}`} />
                  <select
                    value={item.voice}
                    onChange={(e) => updateBlock(idx, 'voice', e.target.value)}
                    className={`bg-slate-900 border ${item.voice !== 'Default' ? 'border-cyan-500/50 text-cyan-100' : 'border-slate-700 text-slate-400'} rounded px-2 py-1 text-xs focus:outline-none focus:border-cyan-500 transition-colors max-w-[100px]`}
                  >
                    {VOICE_PRESETS.map(vp => (
                      <option key={vp} value={vp}>{vp}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Energy Level Selector (New Feature) */}
              <button
                onClick={() => cycleEnergy(idx)}
                className={`flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-bold transition-all ${energyColor}`}
                title={`Интенсивность: ${energy} (Нажмите для изменения)`}
              >
                <BarChart2 className="w-3 h-3" />
                <span>{energy === 'High' ? 'MAX' : energy === 'Low' ? 'MIN' : 'MID'}</span>
              </button>

              {/* Categorized Solo Instrument Selector */}
              {item.type === 'Solo' && (
                <div className="flex items-center gap-1 animate-fade-in w-full sm:w-auto">
                  <Music className="w-3 h-3 text-fuchsia-400" />
                  <select
                    value={item.details || (filteredInstruments[0] ? filteredInstruments[0].value : 'Electric Guitar')}
                    onChange={(e) => updateBlock(idx, 'details', e.target.value)}
                    className="bg-slate-900 border border-fuchsia-500/50 text-fuchsia-100 rounded px-2 py-1 text-xs focus:outline-none w-full sm:w-auto"
                  >
                     {item.details && !filteredInstruments.some(i => i.value === item.details) && (
                        <option value={item.details} className="text-red-400">⚠️ {item.details} (Нетипично)</option>
                     )}
                     {/* Group by Category */}
                     {[...new Set(filteredInstruments.map(i => i.category))].map(category => (
                        <optgroup key={category} label={category}>
                          {filteredInstruments.filter(i => i.category === category).map(inst => (
                            <option key={inst.value} value={inst.value}>{inst.label}</option>
                          ))}
                        </optgroup>
                     ))}
                  </select>
                </div>
              )}

              {/* Categorized Atmosphere Selector */}
              {item.type === 'Atmosphere' && (
                 <div className="flex items-center gap-1 animate-fade-in w-full sm:w-auto">
                  <CloudDrizzle className="w-3 h-3 text-teal-400" />
                  <select
                    value={item.details || 'Rain'}
                    onChange={(e) => updateBlock(idx, 'details', e.target.value)}
                    className="bg-slate-900 border border-teal-500/50 text-teal-100 rounded px-2 py-1 text-xs focus:outline-none w-full sm:w-auto"
                  >
                    {[...new Set(ATMOSPHERIC_SOUNDS_LIST.map(i => i.category))].map(category => (
                        <optgroup key={category} label={category}>
                          {ATMOSPHERIC_SOUNDS_LIST.filter(i => i.category === category).map(sound => (
                            <option key={sound.value} value={sound.value}>{sound.label}</option>
                          ))}
                        </optgroup>
                     ))}
                  </select>
                </div>
              )}
            </div>
            
            {/* Controls */}
            <div className="flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-opacity border-t sm:border-t-0 sm:border-l border-slate-700 pt-2 sm:pt-0 sm:pl-2 justify-end sm:justify-start w-full sm:w-auto">
              <button 
                onClick={() => moveBlock(idx, 'up')}
                disabled={idx === 0}
                className="p-1 hover:bg-slate-600 rounded text-slate-300 disabled:opacity-20"
              >
                <ArrowUp className="w-3 h-3" />
              </button>
              <button 
                onClick={() => moveBlock(idx, 'down')}
                disabled={idx === structure.length - 1}
                className="p-1 hover:bg-slate-600 rounded text-slate-300 disabled:opacity-20"
              >
                <ArrowDown className="w-3 h-3" />
              </button>
              <button 
                onClick={() => removeBlock(idx)}
                className="p-1 hover:bg-red-500/20 hover:text-red-400 rounded text-slate-400"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        )})}
      </div>

      {/* Grouped Add Buttons */}
      <div className="space-y-3 pt-2">
         
         {/* Group 1: Standard Song Structure */}
         <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase mb-1 flex items-center gap-1">
              <AlignLeft className="w-3 h-3" /> Основные блоки
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {standardBlocks.map((block) => (
                <button
                  key={block}
                  onClick={() => addBlock(block as StructureBlockType)}
                  className="flex items-center justify-center px-2 py-2 rounded-lg text-[10px] font-medium transition-all active:scale-95 border bg-slate-800 border-slate-600 text-slate-300 hover:border-cyan-500 hover:text-white"
                >
                  {BLOCK_LABELS[block as StructureBlockType].split('(')[0]}
                </button>
              ))}
            </div>
         </div>

         {/* Group 2: Dynamics & Energy */}
         <div>
            <p className="text-[10px] text-yellow-600 font-bold uppercase mb-1 flex items-center gap-1">
              <Zap className="w-3 h-3" /> Динамика & Энергия
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {dynamicBlocks.map((block) => (
                <button
                  key={block}
                  onClick={() => addBlock(block as StructureBlockType)}
                  className="flex items-center justify-center px-2 py-2 rounded-lg text-[10px] font-medium transition-all active:scale-95 border bg-yellow-900/10 border-yellow-600/30 text-yellow-500 hover:border-yellow-400 hover:text-yellow-300 hover:bg-yellow-900/20"
                >
                  {BLOCK_LABELS[block as StructureBlockType].split('(')[0]}
                </button>
              ))}
            </div>
         </div>

         {/* Group 3: Special FX */}
         <div>
            <p className="text-[10px] text-fuchsia-600 font-bold uppercase mb-1 flex items-center gap-1">
              <VolumeX className="w-3 h-3" /> FX / Соло / Нарратив
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {specialBlocks.map((block) => (
                <button
                  key={block}
                  onClick={() => addBlock(block as StructureBlockType)}
                  className="flex items-center justify-center px-2 py-2 rounded-lg text-[10px] font-medium transition-all active:scale-95 border bg-fuchsia-900/10 border-fuchsia-600/30 text-fuchsia-400 hover:border-fuchsia-400 hover:text-fuchsia-300 hover:bg-fuchsia-900/20"
                >
                   {block === 'Solo' && <Music className="w-3 h-3 mr-1" />}
                   {block === 'Atmosphere' && <CloudDrizzle className="w-3 h-3 mr-1" />}
                   {BLOCK_LABELS[block as StructureBlockType].split('(')[0]}
                </button>
              ))}
            </div>
         </div>

      </div>
    </div>
  );
});