import React, { useState, useMemo, useRef, useEffect } from 'react';
import { SongRequest, Mood, Genre, SongLanguage, MusicalKey, MusicalScale, LyricsMode, AudioFidelity, ReverbLevel, Preset, Pacing, RhymeScheme, StructureItem, StructureBlockType, TimeSignature, SoundStage, ProductionTechnique, PromptAnalysisResult, AlbumPlan, AlbumTrack, EnergyLevel, ArtistDef, JingleType, JingleVoice, JingleEnding, JingleIntroLength, JingleVocalStyle, ChorusType, ChorusVibe, ChorusVoiceType, ChorusStructurePreset, ChorusPersona, ChorusSFX, ChorusGimmick, ChorusCategory } from '../types';
import { MOODS, GENRES, LANGUAGES, MUSICAL_KEYS, MUSICAL_SCALES, VOCAL_TAGS, AUDIO_FIDELITIES, REVERB_LEVELS, PACING_LEVELS, RHYME_SCHEMES, DEFAULT_STRUCTURE, ARTIST_CATALOG, CATALOG_COUNTRIES, CATALOG_CATEGORIES, TIME_SIGNATURES, SOUND_STAGES, PRODUCTION_TECHNIQUES, GOLDEN_PRESETS, STRUCTURE_BLOCK_TYPES, VOICE_PRESETS, ATMOSPHERIC_SOUNDS_LIST, JINGLE_TYPE_MAP, DEFAULT_JINGLE_STRUCTURE, JINGLE_VOICE_MAP, JINGLE_ENDING_MAP, JINGLE_INTRO_LENGTH_MAP, JINGLE_VOCAL_STYLE_MAP, CHORUS_TYPES_MAP, CHORUS_VIBES_MAP, CHORUS_VOICE_MAP, CHORUS_STRUCTURE_MAP, DEFAULT_CHORUS_STRUCTURE, CHORUS_PERSONA_MAP, CHORUS_SFX_MAP, CHORUS_GIMMICK_MAP, CHORUS_TOAST_KEYS, CHORUS_HOOK_KEYS } from '../constants';
import { StructureBuilder } from './StructureBuilder';
import { analyzeTrackReference, analyzeAndFixRequest, generateAlbumPlan, generateAutoSlogan } from '../services/geminiService';
import { PromptDoctorModal } from './PromptDoctorModal';
import { Wand2, Mic2, Music4, Dna, Sparkles, Dice5, Settings2, Ban, Radio, Disc, Save, FolderOpen, Clock, ArrowRight, Flame, Calculator, Search, Users, X, Upload, Download, Globe, Music, Activity, Speaker, Disc3, LayoutTemplate, Mic, MicOff, Stethoscope, Library, PlayCircle, Loader2, Hourglass, Expand, CloudFog, Star, Zap, SortAsc, SortDesc, Copy, Check, RotateCcw, Megaphone, User, Volume2, Flag, Timer, PartyPopper, Wine, AlignJustify, Drama, Megaphone as MegaphoneIcon, Shuffle, Ear, Target, Gauge } from 'lucide-react';

interface InputFormProps {
  request: SongRequest;
  onChange: (newRequest: SongRequest) => void;
  onSubmit: () => void;
  isLoading: boolean;
  onSavePreset: (name: string) => void;
  presets: Preset[];
  onLoadPreset: (preset: Preset) => void;
  onReset: () => void;
}

type Tab = 'basic' | 'structure' | 'style' | 'lyrics' | 'album';
type ChorusTab = 'concept' | 'vibe' | 'gimmicks';

// Type definition for Web Speech API
interface IWindow extends Window {
  webkitSpeechRecognition: any;
  SpeechRecognition: any;
}

export const InputForm: React.FC<InputFormProps> = ({ request, onChange, onSubmit, isLoading, onSavePreset, presets, onLoadPreset, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('basic');
  const [activeChorusTab, setActiveChorusTab] = useState<ChorusTab>('concept'); // New state for Chorus tabs
  const [presetName, setPresetName] = useState('');
  const [showSavePreset, setShowSavePreset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Voice Input State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  
  // Ref for request to handle stale closures in SpeechRecognition callbacks
  const requestRef = useRef(request);

  // Update ref when request changes
  useEffect(() => {
    requestRef.current = request;
  }, [request]);

  // Cleanup SpeechRecognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.onend = null;
      }
    };
  }, []);
  
  // Artist Catalog State
  const [showArtistCatalog, setShowArtistCatalog] = useState(false);
  const [artistSearch, setArtistSearch] = useState('');
  const [artistCountry, setArtistCountry] = useState<string>('Все страны');
  const [artistCategory, setArtistCategory] = useState<string>('Все жанры');
  const [artistSortBy, setArtistSortBy] = useState<'name' | 'name_desc' | 'country' | 'category'>('name');
  const [justMatchedArtist, setJustMatchedArtist] = useState<string | null>(null);

  // Track Reference Toggle
  const [useTrackRef, setUseTrackRef] = useState(false);
  const [isAnalyzingStructure, setIsAnalyzingStructure] = useState(false);

  // Prompt Doctor State
  const [showDoctor, setShowDoctor] = useState(false);
  const [isDoctorAnalyzing, setIsDoctorAnalyzing] = useState(false);
  const [doctorResult, setDoctorResult] = useState<PromptAnalysisResult | null>(null);

  // Album Architect State
  const [albumPlan, setAlbumPlan] = useState<AlbumPlan | null>(null);
  const [isGeneratingAlbum, setIsGeneratingAlbum] = useState(false);
  const [albumDurationPreference, setAlbumDurationPreference] = useState<'Standard' | 'Extended' | 'Epic'>('Extended');

  // State for Target Duration (Auto-Fit)
  const [targetDurationMin, setTargetDurationMin] = useState<number>(3.0); // 3.0 minutes default

  // Chaos Mode Settings
  const [chaosLength, setChaosLength] = useState<'Random' | 'Short' | 'Medium' | 'Long' | 'Epic'>('Random');

  // Full Screen Text Editor
  const [showLyricsEditor, setShowLyricsEditor] = useState(false);

  // Slogan Generation State
  const [isGeneratingSlogan, setIsGeneratingSlogan] = useState(false);

  const handleChange = (field: keyof SongRequest, value: any) => {
    const updatedRequest = { ...request, [field]: value };
    
    // Ghost Writer Logic Reset:
    if ((field === 'referenceTrack' || field === 'soundAlike') && !value) {
        updatedRequest.strictRhythm = false;
    }

    // Switch to Auto when adding a reference
    if ((field === 'soundAlike' || field === 'referenceTrack') && value && !request[field]) {
        updatedRequest.moodStart = 'Auto';
        updatedRequest.moodEnd = 'Auto';
        updatedRequest.pacing = 'Auto';
    }

    onChange(updatedRequest);
  };

  const handleModeSwitch = (mode: 'Song' | 'Jingle' | 'Chorus') => {
    if (mode === 'Jingle') {
      onChange({
        ...request,
        mode: 'Jingle',
        structure: DEFAULT_JINGLE_STRUCTURE,
        topic: request.topic || 'Реклама утреннего шоу...',
        jingleIntroLength: 'Short',
        jingleVocalStyle: 'Sung'
      });
    } else if (mode === 'Chorus') {
      onChange({
        ...request,
        mode: 'Chorus',
        structure: DEFAULT_CHORUS_STRUCTURE,
        topic: '',
        chorusCategory: 'Toast', // Reset to default
        chorusType: 'Success',
        chorusVibe: 'Folk',
        chorusVoice: 'Choir',
        chorusStructurePreset: 'Standard',
        chorusPersona: 'None',
        chorusSFX: 'None',
        chorusGimmick: 'None',
        companyName: '',
        enableContrast: false,
        contrastVibe: 'Club',
        bpm: 120 // Reset BPM
      });
    } else {
      onChange({
        ...request,
        mode: 'Song',
        structure: DEFAULT_STRUCTURE
      });
    }
  };

  // ... (Other handlers like toggleVocalTag, handleGacha, etc. - kept as is) ...
  const toggleVocalTag = (tag: string) => {
    const newTags = request.vocalTags.includes(tag)
      ? request.vocalTags.filter(t => t !== tag)
      : [...request.vocalTags, tag];
    handleChange('vocalTags', newTags);
  };

  const handleGacha = () => {
    const randomGenre = GENRES[Math.floor(Math.random() * GENRES.length)];
    const randomMood = MOODS[Math.floor(Math.random() * MOODS.length)];
    const randomBpm = Math.floor(Math.random() * (180 - 70 + 1)) + 70;
    
    onChange({
      ...request,
      primaryGenre: randomGenre,
      secondaryGenre: undefined,
      genreMixRatio: 0,
      moodStart: randomMood,
      moodEnd: randomMood,
      bpm: randomBpm,
      topic: request.topic || "Неожиданное путешествие в пустоту..."
    });
  };

  const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  const handleChaosMode = () => {
     // ... (Existing Chaos Mode Logic) ...
     const chaosTopics = [
        "Восстание тостеров на Марсе против Илона Маска",
        "Печальный огурец ищет смысл жизни в холодильнике",
        "Кибер-бабушка хакает Пентагон через вязальную спицу",
        "Симфония скрипучей двери в пустом спортзале",
        "Любовь между утюгом и wi-fi роутером 6-го поколения",
        "Дискотека в библиотеке Ивана Грозного под дабстеп",
        "Кот-самурай сражается с пылесосом за честь клана",
        "Грибной дождь из неоновых медуз",
        "Философский рэп от лица потерянного носка",
        "Хор зомби поет рождественские гимны",
        "Битва экстрасенсов на космической станции"
     ];
     const randomTopic = pick(chaosTopics);

     const g1 = pick(GENRES);
     const g2 = pick(GENRES);
     const g3 = pick(GENRES);
     const randomMoodStart = pick(MOODS);
     const randomMoodEnd = pick(MOODS);
     const randomBpm = Math.floor(Math.random() * 140) + 60; 
     
     let minBlocks = 6;
     let maxBlocks = 12;

     switch (chaosLength) {
        case 'Short': minBlocks = 5; maxBlocks = 7; break; 
        case 'Medium': minBlocks = 8; maxBlocks = 12; break; 
        case 'Long': minBlocks = 14; maxBlocks = 22; break; 
        case 'Epic': minBlocks = 28; maxBlocks = 36; break; 
        case 'Random': default: minBlocks = 8; maxBlocks = 20; break;
     }

     const numBlocks = Math.floor(Math.random() * (maxBlocks - minBlocks + 1)) + minBlocks;
     const safeBlockTypes = STRUCTURE_BLOCK_TYPES.filter(t => t !== 'Outro' && t !== 'Intro' && t !== 'Big Finish' && t !== 'Fade Out');
     const chaosStructure: StructureItem[] = [];
     
     chaosStructure.push({
        id: crypto.randomUUID(),
        type: 'Intro',
        voice: 'Default',
        energy: 'Low'
     });

     for (let i = 0; i < numBlocks - 2; i++) {
        chaosStructure.push({
           id: crypto.randomUUID(),
           type: pick(safeBlockTypes),
           voice: pick(VOICE_PRESETS), 
           energy: pick<EnergyLevel>(['Low', 'Mid', 'High']),
           details: Math.random() > 0.8 ? 'Glitch FX' : '' 
        });
     }

     chaosStructure.push({
        id: crypto.randomUUID(),
        type: 'Outro',
        voice: 'Default',
        energy: 'Low'
     });

     const chaosFidelity = pick(AUDIO_FIDELITIES);
     const chaosReverb = pick(REVERB_LEVELS);
     const chaosStage = pick(SOUND_STAGES);
     const chaosTech = pick(PRODUCTION_TECHNIQUES);
     const randomAmbience = pick(ATMOSPHERIC_SOUNDS_LIST).label; 
     const randomVocalTags = [pick(VOCAL_TAGS), pick(VOCAL_TAGS)];

     onChange({
        ...request,
        topic: `${randomTopic} [CHAOS MODE]`,
        useInternetSearch: false, 
        primaryGenre: 'Custom',
        customGenre: `Chaotic Fusion of ${g1} and ${g2} with elements of ${g3}`,
        secondaryGenre: undefined, 
        genreMixRatio: 50,
        moodStart: randomMoodStart,
        moodEnd: randomMoodEnd,
        soundAlike: '',
        referenceTrack: '',
        vocalOnly: false,
        bpm: randomBpm,
        timeSignature: pick(TIME_SIGNATURES),
        musicalKey: pick(MUSICAL_KEYS),
        musicalScale: pick(MUSICAL_SCALES),
        structure: chaosStructure,
        introAmbience: randomAmbience,
        fidelity: chaosFidelity,
        reverb: chaosReverb,
        soundStage: chaosStage,
        productionTechnique: chaosTech,
        lyricsMode: 'Generate',
        pacing: 'Chaotic',
        rhymeScheme: pick(RHYME_SCHEMES),
        vocalTags: randomVocalTags,
        excludeTags: '', 
     });
     
     alert(`😈 Полный Хаос активирован!\n\nТема: ${randomTopic}\nДлина: ${chaosLength} (${numBlocks} блоков)\nЖанр: ${g1} + ${g2}\n\nПроверьте вкладки "Аранжировка" и "Стиль"!`);
     setActiveTab('structure'); 
  };

  const handleVoiceInput = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.onend = null;
        recognitionRef.current.onresult = null;
        recognitionRef.current = null;
      }
      setIsListening(false);
      return;
    }

    const w = window as unknown as IWindow;
    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Ваш браузер не поддерживает голосовой ввод. Попробуйте Chrome или Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ru-RU';
    recognition.interimResults = false;
    recognition.continuous = true; 
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      let newTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          newTranscript += event.results[i][0].transcript;
        }
      }
      
      if (newTranscript) {
        const trimmedNew = newTranscript.trim();
        if (trimmedNew) {
           const currentTopic = requestRef.current.topic || '';
           const spacer = (currentTopic.length > 0 && !currentTopic.endsWith(' ')) ? ' ' : '';
           const updatedTopic = `${currentTopic}${spacer}${trimmedNew}`;
           onChange({ ...requestRef.current, topic: updatedTopic });
        }
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleAnalyzeStructure = async () => {
    if (!request.soundAlike || !request.referenceTrack) return;
    setIsAnalyzingStructure(true);
    try {
      const analysis = await analyzeTrackReference(request.soundAlike, request.referenceTrack);
      const newReq = { ...request };
      newReq.structure = analysis.structure;
      newReq.bpm = analysis.bpm;
      if (analysis.sonicFingerprint) {
         newReq.primaryGenre = 'Custom';
         newReq.customGenre = analysis.sonicFingerprint;
         newReq.secondaryGenre = undefined;
         newReq.genreMixRatio = 0;
         newReq.fidelity = 'По умолчанию';
         newReq.reverb = 'По умолчанию';
         newReq.soundStage = 'По умолчанию';
         newReq.productionTechnique = 'По умолчанию';
      } else if (analysis.genre) {
         newReq.primaryGenre = analysis.genre;
      }
      if (analysis.mood) {
         newReq.moodStart = analysis.mood;
         newReq.moodEnd = analysis.mood;
      }
      if (analysis.key) newReq.musicalKey = analysis.key;
      if (analysis.scale) newReq.musicalScale = analysis.scale;
      if (analysis.timeSignature) newReq.timeSignature = analysis.timeSignature;
      if (analysis.pacing) newReq.pacing = analysis.pacing;

      onChange(newReq);
      setActiveTab('structure'); 
      alert(`Трек проанализирован!\nBPM: ${analysis.bpm}\nFingerprint: ${analysis.sonicFingerprint}\nMood: ${analysis.mood}`);
    } catch (e) {
      console.error(e);
      alert("Не удалось проанализировать трек. Проверьте API ключ или название.");
    } finally {
      setIsAnalyzingStructure(false);
    }
  };

  const handlePromptDoctor = async () => {
     setShowDoctor(true);
     setIsDoctorAnalyzing(true);
     setDoctorResult(null);
     try {
       const result = await analyzeAndFixRequest(request);
       setDoctorResult(result);
     } catch (e) {
       console.error(e);
       alert("Prompt Doctor encountered an error.");
       setShowDoctor(false);
     } finally {
       setIsDoctorAnalyzing(false);
     }
  };

  const handleApplyDoctorFix = () => {
    if (doctorResult) {
      onChange(doctorResult.fixedRequest);
      setShowDoctor(false);
      alert("Исправления применены!");
    }
  };

  const handleGenerateAlbum = async () => {
    if (!request.topic) {
       alert("Введите концепт или тему альбома во вкладке 'Концепт'.");
       return;
    }
    setIsGeneratingAlbum(true);
    setAlbumPlan(null);
    try {
      const plan = await generateAlbumPlan(request.topic, request.primaryGenre, request.soundAlike || "", albumDurationPreference);
      setAlbumPlan(plan);
    } catch (e) {
      console.error(e);
      alert("Ошибка генерации альбома.");
    } finally {
      setIsGeneratingAlbum(false);
    }
  };

  const handleLoadTrackFromAlbum = (track: AlbumTrack, index: number) => {
    if (!albumPlan) return;
    const contextPrompt = `Album Concept: "${albumPlan.title}". Track #${index + 1}: "${track.title}". Narrative Context: ${track.storyBeat}`;
    const mappedStructure: StructureItem[] = track.structureHint && track.structureHint.length > 0 
       ? track.structureHint.map(s => {
           return {
             id: crypto.randomUUID(), 
             type: s.type as any, 
             details: s.details || '',
             voice: s.voice || 'Default',
             energy: s.energy as any || 'Mid'
           };
       })
       : DEFAULT_STRUCTURE;

    const newReq = {
      ...request, 
      topic: contextPrompt,
      moodStart: track.mood,
      moodEnd: track.mood,
      bpm: track.bpm,
      musicalKey: track.key, 
      musicalScale: track.scale,
      primaryGenre: 'Custom',
      customGenre: albumPlan.styleDNA, 
      secondaryGenre: undefined, 
      genreMixRatio: 0,
      structure: mappedStructure,
      lyricsMode: 'Generate' as LyricsMode,
      ownLyrics: '',
      extensionContext: ''
    };
    if (track.timeSignature) newReq.timeSignature = track.timeSignature;
    if (track.pacing) newReq.pacing = track.pacing;
    onChange(newReq);
    alert(`Трек "${track.title}" загружен! Настройки, тональность и стиль обновлены.`);
    setActiveTab('basic'); 
  };

  const handleAutoSlogan = async () => {
    if (!request.topic) {
      alert("Сначала введите тему/контекст в поле описания!");
      return;
    }
    setIsGeneratingSlogan(true);
    try {
      const slogan = await generateAutoSlogan(request.topic, request.language);
      onChange({ ...request, stationSlogan: slogan });
    } catch (e) {
      console.error(e);
      alert("Не удалось сгенерировать слоган.");
    } finally {
      setIsGeneratingSlogan(false);
    }
  };

  const filteredArtists = useMemo(() => {
    return ARTIST_CATALOG.filter(artist => {
      const matchesSearch = artist.name.toLowerCase().includes(artistSearch.toLowerCase());
      const matchesCountry = artistCountry === 'Все страны' || artist.country === artistCountry;
      const matchesCategory = 
        artistCategory === 'Все жанры' || 
        artist.category === artistCategory ||
        artist.genres.toLowerCase().includes(artistCategory.toLowerCase());

      return matchesSearch && matchesCountry && matchesCategory;
    }).sort((a, b) => {
      if (artistSortBy === 'name') return a.name.localeCompare(b.name);
      if (artistSortBy === 'name_desc') return b.name.localeCompare(a.name);
      if (artistSortBy === 'country') return a.country.localeCompare(b.country);
      if (artistSortBy === 'category') return a.category.localeCompare(b.category);
      return 0;
    });
  }, [artistSearch, artistCountry, artistCategory, artistSortBy]);

  const handleSelectArtist = (name: string) => {
    const newReq = { ...request, soundAlike: name };
    newReq.moodStart = 'Auto';
    newReq.moodEnd = 'Auto';
    newReq.pacing = 'Auto';
    onChange(newReq);
    setShowArtistCatalog(false);
  };

  const handleResetCatalog = () => {
    setArtistSearch('');
    setArtistCountry('Все страны');
    setArtistCategory('Все жанры');
    setArtistSortBy('name');
  };

  const handleMatchStyle = (artist: ArtistDef) => {
     // ... (Existing Match Style Logic) ...
     const newReq = { ...request };
     newReq.primaryGenre = 'Custom';
     newReq.customGenre = artist.genres;
     newReq.soundAlike = artist.name;
     newReq.secondaryGenre = undefined; // Clear secondary for purity
     newReq.genreMixRatio = 0;
     newReq.moodStart = 'Auto';
     newReq.moodEnd = 'Auto';
     newReq.pacing = 'Auto';

     // 2. Infer Vocal Tags
     const inferredVocals = [];
     const lowerGenres = artist.genres.toLowerCase();
     if (lowerGenres.includes('male')) inferredVocals.push('Male Vocals');
     if (lowerGenres.includes('female')) inferredVocals.push('Female Vocals');
     if (lowerGenres.includes('choir')) inferredVocals.push('Choir');
     if (lowerGenres.includes('whisper')) inferredVocals.push('Whisper');
     if (lowerGenres.includes('shout') || lowerGenres.includes('scream')) inferredVocals.push('Shout');
     newReq.vocalTags = inferredVocals;

     // 3. Heuristic BPM (very rough guess based on category)
     if (artist.category === 'DnB' || artist.category === 'Phonk') newReq.bpm = 160;
     else if (artist.category === 'Rock/Metal') newReq.bpm = 130;
     else if (artist.category === 'Pop') newReq.bpm = 120;
     else if (artist.category === 'Rap/Hip-Hop') newReq.bpm = 90;
     else if (artist.category === 'Chanson') newReq.bpm = 100;
     else if (artist.category === 'Classic/Orchestral') newReq.bpm = 80;

     onChange(newReq);
     setJustMatchedArtist(artist.name);
     setTimeout(() => setJustMatchedArtist(null), 2000);
     if (request.mode === 'Song') {
        setActiveTab('style');
     }
     setShowArtistCatalog(false);
  };

  const handleRandomArtist = () => {
     const randomArtist = ARTIST_CATALOG[Math.floor(Math.random() * ARTIST_CATALOG.length)];
     handleMatchStyle(randomArtist);
     alert(`Выбран случайный артист: ${randomArtist.name}!\nСтиль применен.`);
  };

  const handleExportProject = () => {
    // ... (Existing export logic) ...
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(request, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "suno_project.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImportClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileObj = event.target.files && event.target.files[0];
    if (!fileObj) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (json.topic !== undefined && json.structure) {
          onChange(json);
          if (json.referenceTrack) setUseTrackRef(true);
          alert("Проект успешно загружен!");
        } else {
          alert("Неверный формат файла проекта.");
        }
      } catch (error) {
        console.error("Error parsing JSON:", error);
        alert("Ошибка при чтении файла.");
      }
    };
    reader.readAsText(fileObj);
    event.target.value = ''; 
  };

  const estimatedDuration = useMemo(() => {
    const blocks = request.structure;
    let totalSeconds = 0;
    blocks.forEach(b => {
      switch (b.type) {
        case 'Intro': totalSeconds += 15; break;
        case 'Verse': totalSeconds += 25; break; 
        case 'Chorus': totalSeconds += 22; break;
        case 'Pre-Chorus': totalSeconds += 12; break;
        case 'Bridge': totalSeconds += 20; break;
        case 'Solo': totalSeconds += 20; break;
        case 'Outro': totalSeconds += 20; break;
        case 'Drop': totalSeconds += 15; break;
        case 'Build Up': totalSeconds += 10; break;
        case 'Atmosphere': totalSeconds += 15; break; 
        case 'Break': totalSeconds += 8; break;
        case 'Spoken Word': totalSeconds += 20; break;
        default: totalSeconds += 10;
      }
    });
    let bpmFactor = 1.0;
    const bpm = request.bpm || 120;
    if (bpm > 140) bpmFactor = 0.85; 
    else if (bpm > 120) bpmFactor = 0.92;
    else if (bpm < 80) bpmFactor = 1.2; 
    else if (bpm < 100) bpmFactor = 1.1;
    totalSeconds = totalSeconds * bpmFactor;
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = Math.floor(totalSeconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }, [request.structure, request.bpm]);

  const handleAutoFit = () => {
    let newStructure: StructureItem[] = [];
    const createBlock = (type: StructureBlockType, details?: string): StructureItem => ({
      id: crypto.randomUUID(),
      type,
      voice: 'Default',
      details
    });
    const getRandomAmbience = () => {
       const random = ATMOSPHERIC_SOUNDS_LIST[Math.floor(Math.random() * ATMOSPHERIC_SOUNDS_LIST.length)];
       return random.value;
    };
    if (targetDurationMin < 2.0) {
      newStructure = [createBlock('Intro'), createBlock('Verse'), createBlock('Chorus'), createBlock('Verse'), createBlock('Chorus'), createBlock('Outro')];
    } else if (targetDurationMin < 3.2) {
      newStructure = [createBlock('Intro'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Bridge'), createBlock('Chorus'), createBlock('Outro')];
    } else if (targetDurationMin < 4.5) {
      newStructure = [createBlock('Atmosphere', getRandomAmbience()), createBlock('Intro'), createBlock('Verse'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Solo', 'Guitar'), createBlock('Bridge'), createBlock('Chorus'), createBlock('Chorus'), createBlock('Outro')];
    } else if (targetDurationMin < 6.0) {
      newStructure = [createBlock('Atmosphere', getRandomAmbience()), createBlock('Intro'), createBlock('Build Up'), createBlock('Verse'), createBlock('Verse'), createBlock('Chorus'), createBlock('Transition'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Solo', 'Instrumental'), createBlock('Bridge'), createBlock('Solo', 'Synthesizer'), createBlock('Drop'), createBlock('Chorus'), createBlock('Chorus'), createBlock('Outro'), createBlock('Atmosphere', getRandomAmbience())];
    } else {
       newStructure = [createBlock('Atmosphere', getRandomAmbience()), createBlock('Intro', 'Slow Build'), createBlock('Instrumental', 'Overture'), createBlock('Verse'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Interlude'), createBlock('Verse'), createBlock('Verse'), createBlock('Pre-Chorus'), createBlock('Chorus'), createBlock('Bridge'), createBlock('Solo', 'Guitar Extended'), createBlock('Solo', 'Synth Extended'), createBlock('Breakdown'), createBlock('Build Up'), createBlock('Drop'), createBlock('Chorus'), createBlock('Chorus'), createBlock('Outro'), createBlock('Big Finish'), createBlock('Atmosphere', getRandomAmbience())];
    }
    let suggestedBpm = 120;
    if (targetDurationMin > 5.5) suggestedBpm = 90; 
    else if (targetDurationMin > 4.5) suggestedBpm = 110; 
    else if (targetDurationMin < 2.5) suggestedBpm = 150; 
    onChange({ ...request, structure: newStructure, bpm: suggestedBpm });
    setActiveTab('structure');
  };

  const isJingle = request.mode === 'Jingle';
  const isChorus = request.mode === 'Chorus';
  const isRhythmLocked = useTrackRef && request.strictRhythm && !!request.referenceTrack;

  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl shadow-xl overflow-hidden flex flex-col h-full relative">
      <div className="bg-slate-900 p-2 border-b border-slate-700 flex justify-between items-center gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-1">
           {/* MODE SWITCHER */}
           <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700 mr-2">
              <button 
                onClick={() => handleModeSwitch('Song')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all flex items-center gap-1 ${!isJingle && !isChorus ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                <Music4 className="w-3 h-3" /> Song
              </button>
              <button 
                onClick={() => handleModeSwitch('Jingle')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all flex items-center gap-1 ${isJingle ? 'bg-fuchsia-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                <Megaphone className="w-3 h-3" /> Jingle
              </button>
              <button 
                onClick={() => handleModeSwitch('Chorus')}
                className={`px-3 py-1 text-[10px] font-bold rounded transition-all flex items-center gap-1 ${isChorus ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                <PartyPopper className="w-3 h-3" /> Припевы
              </button>
           </div>

           <FolderOpen className="w-4 h-4 text-slate-500" />
           <select 
             className="bg-slate-800 text-xs text-slate-300 border border-slate-700 rounded px-2 py-1 max-w-[120px]"
             onChange={(e) => {
                let p = presets.find(p => p.id === e.target.value);
                if (!p) p = GOLDEN_PRESETS.find(p => p.id === e.target.value);
                if (p) onLoadPreset(p);
             }}
             value=""
           >
             <option value="" disabled>Пресет...</option>
             <optgroup label="Мои пресеты">
                {presets.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
             </optgroup>
             <optgroup label="🌟 Golden Starters">
                {GOLDEN_PRESETS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
             </optgroup>
           </select>
           
           {showSavePreset ? (
            <div className="flex animate-fade-in">
               <input 
                 type="text" 
                 className="bg-slate-800 text-xs text-white px-2 py-1 rounded-l border border-slate-600 w-20"
                 placeholder="Имя..."
                 value={presetName}
                 onChange={(e) => setPresetName(e.target.value)}
               />
               <button 
                 onClick={() => {
                   if(presetName) {
                     onSavePreset(presetName);
                     setShowSavePreset(false);
                     setPresetName('');
                   }
                 }}
                 className="bg-green-600 text-white px-2 rounded-r text-xs font-bold hover:bg-green-500"
               >
                 OK
               </button>
            </div>
          ) : (
            <button onClick={() => setShowSavePreset(true)} className="flex items-center gap-1 text-xs text-cyan-400 hover:text-white transition-colors">
               <Save className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* RESET BUTTON */}
          <button
             type="button"
             onClick={(e) => {
               e.preventDefault();
               e.stopPropagation();
               onReset();
             }}
             className="flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-red-900/50 border border-slate-600 hover:border-red-500 rounded text-[10px] text-slate-300 hover:text-red-200 transition-colors"
             title="Сброс к заводским настройкам (удалит введенный текст)"
          >
             <RotateCcw className="w-3 h-3" /> Сброс
          </button>

          {!isChorus && (
            <button
               onClick={handlePromptDoctor}
               className="flex items-center gap-1 px-2 py-1 bg-teal-900/40 hover:bg-teal-700 border border-teal-600/50 rounded text-[10px] text-teal-200 transition-colors animate-pulse-slow"
               title="Prompt Doctor (Analyze & Fix)"
            >
               <Stethoscope className="w-3 h-3" /> Fix
            </button>
          )}
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".json" onChange={handleFileChange} />
          <button onClick={handleImportClick} className="flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-[10px] text-slate-300 transition-colors" title="Загрузить проект (.json)">
            <Upload className="w-3 h-3" /> Импорт
          </button>
          <button onClick={handleExportProject} className="flex items-center gap-1 px-2 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded text-[10px] text-slate-300 transition-colors" title="Сохранить проект (.json)">
            <Download className="w-3 h-3" /> Экспорт
          </button>
        </div>
      </div>

      {/* TABS HEADER - SONG MODE */}
      {!isChorus && (
        <div className="flex border-b border-slate-700 bg-slate-900/50">
          {[
            { id: 'basic', label: isJingle ? 'Джингл Setup' : 'Концепт', icon: isJingle ? <Megaphone className="w-4 h-4" /> : <Music4 className="w-4 h-4" /> },
            { id: 'structure', label: 'Аранж.', icon: <Dna className="w-4 h-4" /> },
            { id: 'style', label: 'Стиль', icon: <Settings2 className="w-4 h-4" /> },
            { id: 'lyrics', label: 'Текст', icon: <Mic2 className="w-4 h-4" /> },
            // Hide Album tab in Jingle Mode
            !isJingle && { id: 'album', label: 'Альбом', icon: <Library className="w-4 h-4 text-fuchsia-400" /> },
          ].filter(Boolean).map((tab: any) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex-1 py-4 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                activeTab === tab.id
                  ? 'text-cyan-400 border-b-2 border-cyan-400 bg-slate-800/50'
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30'
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* TABS HEADER - CHORUS MODE (NEW) */}
      {isChorus && (
         <div className="flex border-b border-amber-500/30 bg-amber-900/20">
            {[
               { id: 'concept', label: '🎯 Основа', icon: <Target className="w-4 h-4" /> },
               { id: 'vibe', label: '🎹 Вайб', icon: <Music className="w-4 h-4" /> },
               { id: 'gimmicks', label: '⚡ Фишки', icon: <Zap className="w-4 h-4" /> }
            ].map((tab: any) => (
               <button
                  key={tab.id}
                  onClick={() => setActiveChorusTab(tab.id as ChorusTab)}
                  className={`flex-1 py-3 text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                     activeChorusTab === tab.id
                        ? 'text-amber-400 border-b-2 border-amber-400 bg-amber-900/30'
                        : 'text-amber-200/50 hover:text-amber-200 hover:bg-amber-900/10'
                  }`}
               >
                  {tab.icon}
                  {tab.label}
               </button>
            ))}
         </div>
      )}

      <div className="p-6 space-y-6 flex-1 overflow-y-auto custom-scrollbar">
        
        {/* CHORUS MODE FORM - UPDATED WITH TABS */}
        {isChorus && (
           <div className="space-y-6 animate-fade-in">
              
              {/* TAB 1: CONCEPT */}
              {activeChorusTab === 'concept' && (
                 <div className="space-y-4 animate-fade-in">
                    
                    {/* Category Switcher */}
                    <div className="bg-slate-900/50 border border-slate-700 p-1 rounded-lg flex">
                       <button
                          onClick={() => handleChange('chorusCategory', 'Toast')}
                          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${request.chorusCategory === 'Toast' || !request.chorusCategory ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                       >
                          <Wine className="w-3 h-3" />
                          🥂 Тосты и Праздники
                       </button>
                       <button
                          onClick={() => handleChange('chorusCategory', 'Hook')}
                          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${request.chorusCategory === 'Hook' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
                       >
                          <Flame className="w-3 h-3" />
                          🔥 Вирусные Хуки
                       </button>
                    </div>

                    {/* Context Inputs */}
                    <div className="bg-slate-900/50 border border-amber-500/20 rounded-xl p-4">
                       <h3 className="text-amber-400 font-bold mb-4 flex items-center gap-2 text-sm"><Target className="w-4 h-4"/> 1. Контекст</h3>
                       <div className="space-y-3">
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">Тип / Повод</label>
                             <select value={request.chorusType} onChange={(e) => handleChange('chorusType', e.target.value as ChorusType)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm text-white focus:border-amber-500 outline-none">
                                {(request.chorusCategory === 'Hook' ? CHORUS_HOOK_KEYS : CHORUS_TOAST_KEYS).map(key => (
                                   <option key={key} value={key}>{CHORUS_TYPES_MAP[key]}</option>
                                ))}
                             </select>
                          </div>
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">{request.chorusCategory === 'Hook' ? 'Тема Тренда' : 'Для кого (Имя/Компания)'}</label>
                             <input type="text" value={request.companyName || ''} onChange={(e) => handleChange('companyName', e.target.value)} placeholder={request.chorusCategory === 'Hook' ? 'Pov: ты забыл ключи...' : 'Отдел Продаж, Иван Иванович...'} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm text-white focus:border-amber-500 outline-none" />
                          </div>
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">Доп. детали</label>
                             <textarea value={request.topic} onChange={(e) => handleChange('topic', e.target.value)} placeholder="Пожелания, шутки, особые слова..." className="w-full h-16 bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm text-white focus:border-amber-500 outline-none resize-none" />
                          </div>
                       </div>
                    </div>

                    {/* Artist Reference */}
                    <div className="bg-slate-900/50 border border-fuchsia-500/20 rounded-xl p-4">
                        <h3 className="text-fuchsia-400 font-bold mb-3 flex items-center gap-2 text-sm">
                           <Sparkles className="w-4 h-4" /> 2. Референс Артиста (Пародия)
                        </h3>
                        <div className="space-y-3">
                           <div className="flex gap-2">
                              <div className="flex-1">
                                 <input type="text" value={request.soundAlike || ''} onChange={(e) => handleChange('soundAlike', e.target.value)} placeholder="Артист (напр. Queen)..." className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm text-white focus:border-fuchsia-500 outline-none" />
                              </div>
                              <button onClick={() => setShowArtistCatalog(true)} className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-3 rounded-lg transition-colors flex items-center justify-center"><Users className="w-4 h-4" /></button>
                           </div>
                           <div>
                              <input type="text" value={request.referenceTrack || ''} onChange={(e) => handleChange('referenceTrack', e.target.value)} placeholder="Трек (напр. We Will Rock You)..." className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm text-white focus:border-fuchsia-500 outline-none" />
                           </div>
                        </div>
                    </div>
                 </div>
              )}

              {/* TAB 2: VIBE */}
              {activeChorusTab === 'vibe' && (
                 <div className="space-y-4 animate-fade-in">
                    <div className="bg-slate-900/50 border border-amber-500/20 rounded-xl p-4">
                       <h3 className="text-amber-400 font-bold mb-3 flex items-center gap-2 text-sm"><Music className="w-4 h-4"/> 1. Атмосфера</h3>
                       <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1 mb-4">
                          {Object.entries(CHORUS_VIBES_MAP).map(([key, label]) => (
                             <button
                                key={key}
                                onClick={() => handleChange('chorusVibe', key as ChorusVibe)}
                                className={`text-left p-2 rounded-lg border transition-all text-xs font-bold ${request.chorusVibe === key ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-amber-500/50 hover:text-slate-200'}`}
                             >
                                {label}
                             </button>
                          ))}
                       </div>
                       
                       {/* BPM Slider (New) */}
                       <div className="mb-4 pt-2 border-t border-slate-700">
                          <label className="text-xs text-slate-400 block mb-1 font-bold flex justify-between">
                             <span>Темп (BPM)</span>
                             <span className="text-amber-400">{request.bpm}</span>
                          </label>
                          <input type="range" min="60" max="200" value={request.bpm} onChange={(e) => handleChange('bpm', Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500" />
                       </div>

                       {/* Viral Contrast */}
                       <div className="border-t border-slate-700 pt-3">
                          <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                                <Shuffle className="w-4 h-4 text-fuchsia-400" />
                                🔀 Сюрприз-Дроп (Viral Contrast)
                             </div>
                             <div 
                               onClick={() => handleChange('enableContrast', !request.enableContrast)}
                               className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${request.enableContrast ? 'bg-fuchsia-600' : 'bg-slate-700'}`}
                             >
                                <div className={`w-3 h-3 bg-white rounded-full absolute top-1 transition-all ${request.enableContrast ? 'left-6' : 'left-1'}`}></div>
                             </div>
                          </div>
                          
                          {request.enableContrast && (
                             <div className="animate-fade-in">
                                <p className="text-[10px] text-slate-400 mb-2">Трек начнется в основном стиле, но на дропе резко сменит жанр.</p>
                                <label className="text-xs text-fuchsia-400 block mb-1 font-bold">Жанр на Дропе:</label>
                                <select 
                                   value={request.contrastVibe || 'Club'} 
                                   onChange={(e) => handleChange('contrastVibe', e.target.value as ChorusVibe)} 
                                   className="w-full bg-slate-800 border border-fuchsia-500/50 rounded-lg p-2 text-xs text-white outline-none"
                                >
                                   {Object.entries(CHORUS_VIBES_MAP).map(([key, label]) => (
                                      <option key={key} value={key}>{label}</option>
                                   ))}
                                </select>
                             </div>
                          )}
                       </div>
                    </div>
                 </div>
              )}

              {/* TAB 3: GIMMICKS */}
              {activeChorusTab === 'gimmicks' && (
                 <div className="space-y-4 animate-fade-in">
                    <div className="grid grid-cols-2 gap-4">
                       <div className="bg-slate-900/50 border border-indigo-500/20 rounded-xl p-3">
                          <label className="text-indigo-400 text-xs font-bold mb-2 flex items-center gap-1"><Mic2 className="w-3 h-3"/> Голос</label>
                          <select value={request.chorusVoice || 'Choir'} onChange={(e) => handleChange('chorusVoice', e.target.value as ChorusVoiceType)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white outline-none">
                             {Object.entries(CHORUS_VOICE_MAP).map(([k, v]) => (
                                <option key={k} value={k}>{v}</option>
                             ))}
                          </select>
                       </div>
                       <div className="bg-slate-900/50 border border-teal-500/20 rounded-xl p-3">
                          <label className="text-teal-400 text-xs font-bold mb-2 flex items-center gap-1"><AlignJustify className="w-3 h-3"/> Структура</label>
                          <select value={request.chorusStructurePreset || 'Standard'} onChange={(e) => handleChange('chorusStructurePreset', e.target.value as ChorusStructurePreset)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white outline-none">
                             {Object.entries(CHORUS_STRUCTURE_MAP).map(([k, v]) => (
                                <option key={k} value={k}>{v}</option>
                             ))}
                          </select>
                       </div>
                    </div>

                    <div className="bg-slate-900/50 border border-yellow-500/20 rounded-xl p-4">
                        <h3 className="text-yellow-400 font-bold mb-3 flex items-center gap-2 text-sm">
                           <Zap className="w-4 h-4"/> Подача и Эффекты
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <div>
                              <label className="text-xs text-slate-400 block mb-1 font-bold flex items-center gap-1">
                                 <Drama className="w-3 h-3"/> Образ (Persona)
                              </label>
                              <select value={request.chorusPersona || 'None'} onChange={(e) => handleChange('chorusPersona', e.target.value as ChorusPersona)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white outline-none">
                                 {Object.entries(CHORUS_PERSONA_MAP).map(([k, v]) => (
                                    <option key={k} value={k}>{v}</option>
                                 ))}
                              </select>
                           </div>
                           <div>
                              <label className="text-xs text-slate-400 block mb-1 font-bold flex items-center gap-1">
                                 <MegaphoneIcon className="w-3 h-3"/> Intro SFX
                              </label>
                              <select value={request.chorusSFX || 'None'} onChange={(e) => handleChange('chorusSFX', e.target.value as ChorusSFX)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white outline-none">
                                 {Object.entries(CHORUS_SFX_MAP).map(([k, v]) => (
                                    <option key={k} value={k}>{v}</option>
                                 ))}
                              </select>
                           </div>
                           
                           {/* Earworm Engine Selector */}
                           <div className="col-span-1 md:col-span-2 mt-2 pt-2 border-t border-slate-700/50">
                              <label className="text-xs text-fuchsia-400 block mb-1 font-bold flex items-center gap-1">
                                 <Ear className="w-3 h-3"/> Мелодический Трюк (Earworm) 🧠
                              </label>
                              <select value={request.chorusGimmick || 'None'} onChange={(e) => handleChange('chorusGimmick', e.target.value as ChorusGimmick)} className="w-full bg-slate-800 border border-fuchsia-500/30 rounded-lg p-2 text-xs text-white outline-none">
                                 {Object.entries(CHORUS_GIMMICK_MAP).map(([k, v]) => (
                                    <option key={k} value={k}>{v}</option>
                                 ))}
                              </select>
                           </div>
                        </div>
                    </div>
                 </div>
              )}
           </div>
        )}

        {/* ... (Rest of the standard Song/Jingle modes code) ... */}
        {!isChorus && activeTab === 'basic' && (
          <div className="space-y-6 animate-fade-in">
            {isJingle ? (
              // --- JINGLE SPECIFIC INPUTS ---
              <div className="space-y-4">
                 <div className="p-4 bg-fuchsia-900/20 border border-fuchsia-500/30 rounded-xl">
                    <h3 className="text-fuchsia-400 font-bold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider"><Radio className="w-4 h-4"/> Jingle Station v2.0</h3>
                    
                    <div className="grid grid-cols-1 gap-3">
                       {/* TYPE SELECTOR */}
                       <div>
                          <label className="text-xs text-slate-400 block mb-1 font-bold">Тип Джингла / Формат</label>
                          <div className="relative">
                             <MegaphoneIcon className="w-3 h-3 absolute left-3 top-3 text-slate-500"/>
                             <select value={request.jingleType || 'Morning Show'} onChange={(e) => handleChange('jingleType', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-8 pr-2 py-2 text-sm text-white focus:border-fuchsia-500 outline-none appearance-none">
                                {Object.entries(JINGLE_TYPE_MAP).map(([key, label]) => (
                                   <option key={key} value={key}>{label}</option>
                                ))}
                             </select>
                          </div>
                       </div>

                       {/* INTRO LENGTH & VOCAL STYLE (NEW) */}
                       <div className="grid grid-cols-2 gap-3">
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">Вступление (Intro)</label>
                             <div className="relative">
                                <Timer className="w-3 h-3 absolute left-3 top-3 text-slate-500"/>
                                <select value={request.jingleIntroLength || 'Short'} onChange={(e) => handleChange('jingleIntroLength', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-8 pr-2 py-2 text-xs text-white focus:border-fuchsia-500 outline-none appearance-none">
                                   {Object.entries(JINGLE_INTRO_LENGTH_MAP).map(([key, label]) => (
                                      <option key={key} value={key}>{label}</option>
                                   ))}
                                </select>
                             </div>
                          </div>
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">Стиль Вокала</label>
                             <div className="relative">
                                <Mic2 className="w-3 h-3 absolute left-3 top-3 text-slate-500"/>
                                <select value={request.jingleVocalStyle || 'Sung'} onChange={(e) => handleChange('jingleVocalStyle', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-8 pr-2 py-2 text-xs text-white focus:border-fuchsia-500 outline-none appearance-none">
                                   {Object.entries(JINGLE_VOCAL_STYLE_MAP).map(([key, label]) => (
                                      <option key={key} value={key}>{label}</option>
                                   ))}
                                </select>
                             </div>
                          </div>
                       </div>

                       {/* VOICE & ENDING */}
                       <div className="grid grid-cols-2 gap-3">
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">Голос Диктора</label>
                             <div className="relative">
                                <User className="w-3 h-3 absolute left-3 top-3 text-slate-500"/>
                                <select value={request.jingleVoice || 'Professional Male'} onChange={(e) => handleChange('jingleVoice', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-8 pr-2 py-2 text-xs text-white focus:border-fuchsia-500 outline-none appearance-none">
                                   {Object.entries(JINGLE_VOICE_MAP).map(([key, label]) => (
                                      <option key={key} value={key}>{label}</option>
                                   ))}
                                </select>
                             </div>
                          </div>
                          <div>
                             <label className="text-xs text-slate-400 block mb-1 font-bold">Финал / Концовка</label>
                             <div className="relative">
                                <Flag className="w-3 h-3 absolute left-3 top-3 text-slate-500"/>
                                <select value={request.jingleEnding || 'Fade Out'} onChange={(e) => handleChange('jingleEnding', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-8 pr-2 py-2 text-xs text-white focus:border-fuchsia-500 outline-none appearance-none">
                                   {Object.entries(JINGLE_ENDING_MAP).map(([key, label]) => (
                                      <option key={key} value={key}>{label}</option>
                                   ))}
                                </select>
                             </div>
                          </div>
                       </div>

                       {/* TEXT FIELDS */}
                       <div className="grid grid-cols-2 gap-3 mt-2">
                          <div>
                             <label className="text-xs text-slate-400 block mb-1">Название Шоу</label>
                             <input type="text" value={request.showName || ''} onChange={(e) => handleChange('showName', e.target.value)} placeholder="Утренний Кофе..." className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white" />
                          </div>
                          <div>
                             <label className="text-xs text-slate-400 block mb-1">Ведущие (Имена)</label>
                             <input type="text" value={request.hostNames || ''} onChange={(e) => handleChange('hostNames', e.target.value)} placeholder="Алекс и Мария..." className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white" />
                          </div>
                       </div>
                       
                       <div>
                          <label className="text-xs text-slate-400 block mb-1 flex items-center gap-2">
                             Слоган / Ключевая фраза
                             <button onClick={handleAutoSlogan} disabled={isGeneratingSlogan} className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-2 py-0.5 rounded text-[10px] flex items-center gap-1 transition-all disabled:opacity-50">
                                {isGeneratingSlogan ? <Loader2 className="w-3 h-3 animate-spin"/> : <Wand2 className="w-3 h-3"/>}
                                Авто
                             </button>
                          </label>
                          <input type="text" value={request.stationSlogan || ''} onChange={(e) => handleChange('stationSlogan', e.target.value)} placeholder="Только хиты 24/7..." className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white" />
                       </div>
                       
                       <div>
                          <label className="text-xs text-slate-400 block mb-1">Гость (Если есть)</label>
                          <input type="text" value={request.guestName || ''} onChange={(e) => handleChange('guestName', e.target.value)} placeholder="Специальный гость..." className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white" />
                       </div>
                    </div>
                 </div>
                 
                 <div>
                    <label className="text-sm font-medium text-slate-300 mb-2 block">Дополнительный контекст (Тема эфира)</label>
                    <textarea value={request.topic} onChange={(e) => handleChange('topic', e.target.value)} placeholder="Например: Розыгрыш призов, Срочные новости о погоде, Начало второго часа..." className="w-full h-20 bg-slate-900/80 border border-slate-600 rounded-xl p-3 text-slate-100 placeholder-slate-500 outline-none resize-none" />
                 </div>
              </div>
            ) : (
              // --- STANDARD SONG INPUTS (No Change) ---
              <>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-medium text-slate-300">Тема / Идея песни</label>
                    <div className="flex gap-2">
                      <button onClick={() => handleChange('useInternetSearch', !request.useInternetSearch)} className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-all border ${request.useInternetSearch ? 'bg-blue-600/30 text-blue-300 border-blue-500' : 'bg-slate-800 text-slate-400 hover:text-white border-slate-700'}`} title="Искать информацию в Google (Real-time)">
                        <Globe className="w-3 h-3" />
                        {request.useInternetSearch ? 'Web Поиск ВКЛ' : 'Web Поиск ВЫКЛ'}
                      </button>
                      <button onClick={handleVoiceInput} className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-all ${isListening ? 'bg-red-500/20 text-red-400 animate-pulse border border-red-500/50' : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'}`} title={isListening ? "Остановить запись" : "Голосовой ввод темы"}>
                        {isListening ? (<><MicOff className="w-3 h-3" /><span>Стоп</span></>) : (<><Mic2 className="w-3 h-3" /><span>Голос</span></>)}
                      </button>
                    </div>
                  </div>
                  <textarea value={request.topic} onChange={(e) => handleChange('topic', e.target.value)} placeholder={request.useInternetSearch ? "Введите запрос для поиска..." : "Киберпанк самурай ищет своего кота..."} className={`w-full h-28 bg-slate-900/80 border rounded-xl p-3 text-slate-100 placeholder-slate-500 outline-none transition-all resize-none ${request.useInternetSearch ? 'border-blue-500/50 focus:ring-2 focus:ring-blue-500' : 'border-slate-600 focus:ring-2 focus:ring-cyan-500'}`} />
                </div>
                
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2"><CloudFog className="w-4 h-4"/>Intro Ambience</label>
                  <input type="text" value={request.introAmbience || ''} onChange={(e) => handleChange('introAmbience', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white" placeholder="Например: Звук дождя и джаза..." />
                </div>

                <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400"><Clock className="w-4 h-4 text-fuchsia-500" /><span className="text-xs uppercase font-bold tracking-wider">Калькулятор v5</span></div>
                    <div className="text-xs text-slate-500">Suno Оценка: <span className="text-white font-mono font-bold">{estimatedDuration}</span></div>
                  </div>
                  <div className="pt-2 border-t border-slate-800">
                      <label className="flex justify-between text-xs font-bold text-indigo-400 mb-2"><span>Целевая длительность</span><span>{targetDurationMin.toFixed(1)} мин</span></label>
                      <div className="flex gap-3 items-center">
                        <input type="range" min="1.0" max="8.0" step="0.1" value={targetDurationMin} onChange={(e) => setTargetDurationMin(parseFloat(e.target.value))} className="flex-1 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
                        <button onClick={handleAutoFit} className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-lg shadow-indigo-500/20" title="Авто-подбор структуры"><Calculator className="w-3 h-3" />Авто-подбор</button>
                      </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Динамика настроения</label>
                  <div className="flex items-center gap-2">
                    <select value={request.moodStart} onChange={(e) => handleChange('moodStart', e.target.value)} className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white">{MOODS.map(m => <option key={m} value={m}>{m === 'Auto' ? 'Auto (Определит ИИ)' : m}</option>)}</select>
                      <ArrowRight className="w-4 h-4 text-slate-500" />
                      <select value={request.moodEnd} onChange={(e) => handleChange('moodEnd', e.target.value)} className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white">{MOODS.map(m => <option key={m} value={m}>{m === 'Auto' ? 'Auto (Определит ИИ)' : m}</option>)}</select>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-700 p-4 rounded-xl space-y-4">
                  <div className="flex justify-between items-center"><label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><Dice5 className="w-4 h-4"/> Генераторы Случайности</label>
                      <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700">{(['Random', 'Short', 'Medium', 'Long', 'Epic'] as const).map(len => (<button key={len} onClick={() => setChaosLength(len)} className={`px-2 py-1 text-[9px] font-bold rounded transition-all ${chaosLength === len ? 'bg-red-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}>{len === 'Random' ? '🎲' : len.charAt(0)}</button>))}</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                      <button onClick={handleGacha} className="py-3 bg-gradient-to-r from-purple-900/50 to-slate-900 border border-purple-500/30 rounded-xl flex items-center justify-center gap-2 text-purple-300 text-sm font-bold hover:text-purple-200"><Dice5 className="w-4 h-4" />Gacha</button>
                      <button onClick={handleChaosMode} className="py-3 bg-gradient-to-r from-red-900/50 to-orange-900/50 border border-red-500/30 rounded-xl flex items-center justify-center gap-2 text-red-300 text-sm font-bold hover:text-red-200"><Zap className="w-4 h-4" />Chaos Mode</button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {!isChorus && activeTab === 'structure' && (
          <div className="animate-fade-in">
             <StructureBuilder 
                structure={request.structure} 
                onChange={(s) => handleChange('structure', s)} 
                genre={request.primaryGenre} // Pass the genre for smart filtering
                bpm={request.bpm}
             />
             {isJingle && (
                <div className="mt-4 p-3 bg-slate-900/50 border border-slate-700 rounded-lg text-xs text-slate-400">
                   ℹ️ Джинглы должны быть короткими! Рекомендуемая структура: Intro -&gt; Voice -&gt; Outro.
                </div>
             )}
          </div>
        )}

        {!isChorus && activeTab === 'style' && (
          <div className="space-y-6 animate-fade-in">
             {/* Use existing Style components, they work for Jingles too */}
             {!isJingle && (
                <div className="bg-slate-900/50 p-4 rounded-xl border border-indigo-500/20 space-y-3">
                  <div className="flex items-center text-sm font-bold text-indigo-400"><Flame className="w-4 h-4 mr-2" />Микшер Жанров</div>
                  <div className="grid grid-cols-2 gap-2">
                    <div><label className="text-[10px] text-slate-500">Основной</label><select value={request.primaryGenre} onChange={(e) => handleChange('primaryGenre', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm text-white">{GENRES.map(g => <option key={g} value={g}>{g}</option>)}<option value="Custom">Свой...</option></select></div>
                    <div><label className="text-[10px] text-slate-500">Доп. (Опция)</label><select value={request.secondaryGenre || ''} onChange={(e) => handleChange('secondaryGenre', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm text-white"><option value="">Нет</option>{GENRES.filter(g => g !== 'Custom').map(g => <option key={g} value={g}>{g}</option>)}</select></div>
                  </div>
                  {request.primaryGenre === 'Custom' && (<textarea value={request.customGenre || ''} onChange={(e) => handleChange('customGenre', e.target.value)} placeholder="Описание жанра..." className="w-full h-20 bg-slate-900 border border-slate-600 rounded-lg p-2 text-xs text-white resize-none" />)}
                  {request.secondaryGenre && (<div className="pt-2"><div className="flex justify-between text-[10px] text-slate-400 mb-1"><span>{request.primaryGenre} ({100 - request.genreMixRatio}%)</span><span>{request.secondaryGenre} ({request.genreMixRatio}%)</span></div><input type="range" min="10" max="90" value={request.genreMixRatio} onChange={(e) => handleChange('genreMixRatio', Number(e.target.value))} className="w-full h-1 bg-indigo-900 rounded-lg appearance-none cursor-pointer accent-indigo-500" /></div>)}
                </div>
             )}

            {!isJingle && (
              <div className="bg-slate-900/50 p-4 rounded-xl border border-fuchsia-500/20">
                <label className="flex items-center justify-between text-sm font-bold text-fuchsia-400 mb-2">
                  <div className="flex items-center"><Sparkles className="w-4 h-4 mr-2" />Артист / Референс</div>
                  {request.soundAlike && (<button onClick={() => { const newValue = !useTrackRef; setUseTrackRef(newValue); if (!newValue) { onChange({ ...request, referenceTrack: '', strictRhythm: false }); } }} className={`text-[10px] px-2 py-0.5 rounded border transition-all ${useTrackRef ? 'bg-fuchsia-500 text-white' : 'bg-slate-800 text-slate-400'}`}>{useTrackRef ? 'Режим: Трек' : 'Режим: Стиль'}</button>)}
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 space-y-2">
                    <input type="text" value={request.soundAlike || ''} onChange={(e) => handleChange('soundAlike', e.target.value)} placeholder="Имя артиста..." className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm text-white focus:border-fuchsia-500 outline-none" />
                    {useTrackRef && request.soundAlike && (<div className="flex items-center gap-2 animate-fade-in"><Disc3 className="w-4 h-4 text-fuchsia-400 shrink-0" /><input type="text" value={request.referenceTrack || ''} onChange={(e) => handleChange('referenceTrack', e.target.value)} placeholder="Название трека..." className="w-full bg-slate-800/50 border border-fuchsia-500/30 rounded-lg p-2 text-xs text-white focus:border-fuchsia-500 outline-none" /><button onClick={handleAnalyzeStructure} disabled={isAnalyzingStructure || !request.referenceTrack} className="bg-indigo-600/80 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors border border-indigo-500/50 flex items-center justify-center min-w-[36px]">{isAnalyzingStructure ? (<div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>) : (<LayoutTemplate className="w-4 h-4" />)}</button></div>)}
                  </div>
                  <button onClick={() => setShowArtistCatalog(true)} className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-3 rounded-lg transition-colors flex items-center justify-center"><Users className="w-5 h-5" /></button>
                </div>
                {request.soundAlike && (<div className="mt-3 flex items-center gap-2 p-2 bg-fuchsia-900/10 rounded-lg border border-fuchsia-500/20"><input type="checkbox" id="vocalOnly" checked={request.vocalOnly || false} onChange={(e) => handleChange('vocalOnly', e.target.checked)} className="w-4 h-4 accent-fuchsia-500 rounded bg-slate-900 border-slate-700" /><label htmlFor="vocalOnly" className="text-xs text-slate-300 cursor-pointer select-none"><span className="font-bold text-fuchsia-400">Только Голос (Vocal Transfer)</span><p className="text-[10px] text-slate-500">Использовать манеру артиста на другом жанре.</p></label></div>)}
              </div>
            )}

            {/* Jingle Audio Options */}
            {isJingle ? (
               <div className="bg-slate-900/50 p-4 rounded-xl border border-fuchsia-500/20">
                  <div className="text-sm font-bold text-fuchsia-400 mb-2 flex items-center"><Settings2 className="w-4 h-4 mr-2" />Звук Джингла (Audio FX)</div>
                  <div className="grid grid-cols-2 gap-3">
                     <div>
                        <label className="text-xs text-slate-400 block mb-1">Качество</label>
                        <select value={request.fidelity || 'Broadcast (Radio)'} onChange={(e) => handleChange('fidelity', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">
                           {AUDIO_FIDELITIES.map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                     </div>
                     <div>
                        <label className="text-xs text-slate-400 block mb-1">Эффекты (Reverb)</label>
                        <select value={request.reverb || 'Студия'} onChange={(e) => handleChange('reverb', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">
                           {REVERB_LEVELS.map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                     </div>
                  </div>
                  <div className="mt-3">
                     <label className="text-xs text-slate-400 block mb-1">Темп речи (Pacing)</label>
                     <select value={request.pacing || 'Rapid / Dense'} onChange={(e) => handleChange('pacing', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">
                        {PACING_LEVELS.map(f => <option key={f} value={f}>{f === 'Auto' ? 'Auto (Определит ИИ)' : f}</option>)}
                     </select>
                  </div>
               </div>
            ) : (
               <>
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-red-500/20">
                    <label className="flex items-center text-sm font-bold text-red-400 mb-2"><Ban className="w-4 h-4 mr-2" />Исключить инструменты</label>
                    <input type="text" value={request.excludeTags || ''} onChange={(e) => handleChange('excludeTags', e.target.value)} placeholder="Без барабанов, без гитары..." className="w-full bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm text-white outline-none" />
                  </div>
                  
                  <div className="bg-slate-900/50 p-4 rounded-xl border border-cyan-500/20 grid grid-cols-2 gap-4">
                    <div className="col-span-2 text-sm font-bold text-cyan-400 flex items-center mb-1"><Radio className="w-4 h-4 mr-2" />Mastering Rack</div>
                    <div><label className="block text-xs text-slate-400 mb-1">Качество (Fidelity)</label><select value={request.fidelity || 'По умолчанию'} onChange={(e) => handleChange('fidelity', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">{AUDIO_FIDELITIES.map(f => <option key={f} value={f}>{f}</option>)}</select></div>
                     <div><label className="block text-xs text-slate-400 mb-1">Реверберация (Reverb)</label><select value={request.reverb || 'По умолчанию'} onChange={(e) => handleChange('reverb', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">{REVERB_LEVELS.map(r => <option key={r} value={r}>{r}</option>)}</select></div>
                    <div className="col-span-2 h-px bg-slate-700/50 my-1"></div>
                    <div><label className="block text-xs text-indigo-400 mb-1 flex items-center gap-1"><Speaker className="w-3 h-3"/> Сцена</label><select value={request.soundStage || 'По умолчанию'} onChange={(e) => handleChange('soundStage', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">{SOUND_STAGES.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                    <div><label className="block text-xs text-indigo-400 mb-1 flex items-center gap-1"><Settings2 className="w-3 h-3"/> Техника</label><select value={request.productionTechnique || 'По умолчанию'} onChange={(e) => handleChange('productionTechnique', e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">{PRODUCTION_TECHNIQUES.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
                  </div>
               </>
            )}

            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <div className="flex justify-between mb-2">
                     <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        BPM (Темп)
                        <div className="w-2 h-2 rounded-full bg-cyan-400" style={{ animation: `pulse ${60/request.bpm}s infinite` }}></div>
                        {isRhythmLocked && <span className="text-[10px] text-fuchsia-400 bg-fuchsia-900/30 px-1 rounded border border-fuchsia-500/30">🔒 Заблокировано референсом</span>}
                     </label>
                     <span className="text-sm font-mono text-cyan-400">{request.bpm}</span>
                  </div>
                  <input type="range" min="60" max="200" value={request.bpm} onChange={(e) => handleChange('bpm', Number(e.target.value))} disabled={isRhythmLocked} className={`w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 ${isRhythmLocked ? 'opacity-50 cursor-not-allowed' : ''}`} />
                </div>
                {!isJingle && (
                   <div className="col-span-2 sm:col-span-1"><label className="text-sm font-medium text-slate-300 mb-2 block">Размер</label><select value={request.timeSignature || '4/4'} onChange={(e) => handleChange('timeSignature', e.target.value as TimeSignature)} disabled={isRhythmLocked} className={`w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm text-white ${isRhythmLocked ? 'opacity-50 cursor-not-allowed' : ''}`}>{TIME_SIGNATURES.map(ts => <option key={ts} value={ts}>{ts}</option>)}</select></div>
                )}
            </div>
            {!isJingle && (
               <div className="grid grid-cols-2 gap-4">
                 <div><label className="text-xs text-slate-400 mb-1 block">Тональность</label><select value={request.musicalKey || ''} onChange={(e) => handleChange('musicalKey', e.target.value as MusicalKey)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"><option value="">Авто</option>{MUSICAL_KEYS.map(k => <option key={k} value={k}>{k}</option>)}</select></div>
                 <div><label className="text-xs text-slate-400 mb-1 block">Лад</label><select value={request.musicalScale || ''} onChange={(e) => handleChange('musicalScale', e.target.value as MusicalScale)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"><option value="">Авто</option>{MUSICAL_SCALES.map(s => <option key={s} value={s}>{s}</option>)}</select></div>
               </div>
            )}
          </div>
        )}

        {/* ... (Rest of InputForm including Lyrics tab, Album tab, Footer, etc.) ... */}
        {/* Same as previous version, just ensuring closing brackets are correct */}
        {!isChorus && activeTab === 'lyrics' && (
          <div className="space-y-6 animate-fade-in">
            {isJingle ? (
               // JINGLE LYRICS MODE
               <div className="bg-fuchsia-900/10 p-4 rounded-xl border border-fuchsia-500/20 text-center">
                  <Volume2 className="w-8 h-8 text-fuchsia-400 mx-auto mb-2" />
                  <h4 className="font-bold text-white mb-2">Автоматический Сценарий</h4>
                  <p className="text-xs text-slate-300 mb-4">
                     В режиме Джинглов текст генерируется автоматически на основе названия шоу и слогана. 
                     Вы можете отредактировать результат после генерации.
                  </p>
                  <label className="text-xs text-slate-400 block mb-1 text-left">Язык Джингла</label>
                  <select value={request.language} onChange={(e) => handleChange('language', e.target.value as SongLanguage)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white mb-3">
                     {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
               </div>
            ) : (
               // SONG LYRICS MODE
               <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="text-xs text-slate-400 mb-1 flex items-center gap-1">
                          Режим генерации
                          <span className="group relative cursor-help">
                             <div className="w-3 h-3 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-slate-300">?</div>
                             <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity">
                                <strong>Сгенерировать:</strong> ИИ пишет текст с нуля.<br/>
                                <strong>Переписать:</strong> ИИ улучшает ваш черновик.<br/>
                                <strong>Двуязычный:</strong> Микс двух языков.<br/>
                                <strong>Продолжить:</strong> Дописывает текст к существующему треку.
                             </div>
                          </span>
                       </label>
                       <select value={request.lyricsMode} onChange={(e) => handleChange('lyricsMode', e.target.value as LyricsMode)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white"><option value="Generate">Сгенерировать (AI)</option><option value="Rewrite">Переписать (Rewrite)</option><option value="Bilingual">Двуязычный (Bilingual)</option><option value="Extend">Продолжить (Extend)</option></select>
                    </div>
                    <div><label className="text-xs text-slate-400 mb-1 block">Язык исполнения</label><select value={request.language} onChange={(e) => handleChange('language', e.target.value as SongLanguage)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white">{LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}</select></div>
                  </div>
                  {request.lyricsMode === 'Bilingual' && (<div><label className="text-xs text-slate-400 mb-1 block">Второй язык</label><input type="text" value={request.secondLanguage || 'English'} onChange={(e) => handleChange('secondLanguage', e.target.value)} className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2 text-sm text-white" /></div>)}
                  {request.lyricsMode !== 'Generate' && request.language !== 'Instrumental' && (
                     <div className="relative">
                        <div className="flex justify-between items-center mb-1">
                           <label className="text-xs text-slate-400 flex items-center gap-1">
                              {request.lyricsMode === 'Rewrite' ? 'Черновик' : request.lyricsMode === 'Extend' ? 'Контекст' : 'Текст'}
                              <span className="group relative cursor-help">
                                 <div className="w-3 h-3 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-slate-300">?</div>
                                 <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity">
                                    Вставьте сюда ваш текст, наброски или идеи. ИИ использует это как основу.
                                 </div>
                              </span>
                           </label>
                           <button onClick={() => setShowLyricsEditor(true)} className="text-[10px] flex items-center gap-1 text-cyan-400 hover:text-white"><Expand className="w-3 h-3" />На весь экран</button>
                        </div>
                        <textarea value={request.lyricsMode === 'Extend' ? (request.extensionContext || '') : (request.ownLyrics || '')} onChange={(e) => handleChange(request.lyricsMode === 'Extend' ? 'extensionContext' : 'ownLyrics', e.target.value)} className="w-full h-32 bg-slate-900 border border-slate-600 rounded-lg p-3 text-sm text-white resize-none font-mono" />
                        {request.lyricsMode === 'Extend' && (
                           <div className="mt-2 flex items-center gap-2">
                              <label className="text-xs text-slate-400 flex items-center gap-1">
                                 С минуты:
                                 <span className="group relative cursor-help">
                                    <div className="w-3 h-3 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-slate-300">?</div>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity">
                                       Укажите точное время (например, 02:30), с которого нужно продолжить генерацию.
                                    </div>
                                 </span>
                              </label>
                              <input type="text" placeholder="02:30" className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-white w-20 text-center" value={request.extendFromMinute || ''} onChange={(e) => handleChange('extendFromMinute', e.target.value)} />
                           </div>
                        )}
                     </div>
                  )}
                  
                  {/* Extended Lyrics Options - Only for Songs */}
                  {request.language !== 'Instrumental' && (
                     <div className="bg-slate-900/50 p-4 rounded-xl border border-cyan-500/20 space-y-4">
                        <div className="flex items-center text-sm font-bold text-cyan-400">
                           <Activity className="w-4 h-4 mr-2" />Флоу и Ритмика
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <div>
                              <label className="text-[10px] text-slate-500 mb-1 flex items-center gap-1">
                                 Плотность (Pacing)
                                 <span className="group relative cursor-help">
                                    <div className="w-3 h-3 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-slate-300">?</div>
                                    <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity">
                                       Определяет, как быстро вокалист произносит слова. Fast = читка/рэп, Slow = распевно.
                                    </div>
                                 </span>
                              </label>
                              <select value={request.pacing} onChange={(e) => handleChange('pacing', e.target.value as Pacing)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">
                                 {PACING_LEVELS.map(p => <option key={p} value={p}>{p === 'Auto' ? 'Auto (Определит ИИ)' : p}</option>)}
                              </select>
                           </div>
                           <div>
                              <label className="text-[10px] text-slate-500 mb-1 flex items-center gap-1">
                                 Схема рифмы
                                 <span className="group relative cursor-help">
                                    <div className="w-3 h-3 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-slate-300">?</div>
                                    <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity">
                                       AABB = парная рифма (простая). ABAB = перекрестная. FreeVerse = белый стих.
                                    </div>
                                 </span>
                              </label>
                              <select value={request.rhymeScheme} onChange={(e) => handleChange('rhymeScheme', e.target.value as RhymeScheme)} className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-xs text-white">
                                 {RHYME_SCHEMES.map(r => <option key={r} value={r}>{r}</option>)}
                              </select>
                           </div>
                        </div>
                        <div className="flex items-center gap-2 p-2 bg-cyan-900/10 rounded-lg border border-cyan-500/20">
                           <input type="checkbox" id="strictRhythm" checked={request.strictRhythm} onChange={(e) => handleChange('strictRhythm', e.target.checked)} className="w-4 h-4 accent-cyan-500 rounded bg-slate-900 border-slate-700" />
                           <label htmlFor="strictRhythm" className="text-xs text-slate-300 cursor-pointer flex-1">
                              <span className="font-bold text-cyan-400 flex items-center gap-1">
                                 Strict Rhythm
                                 <span className="group relative cursor-help">
                                    <div className="w-3 h-3 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-slate-300">?</div>
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-[10px] text-slate-300 rounded border border-slate-600 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity">
                                       ИИ будет строго считать слоги в каждой строке, чтобы текст идеально ложился в бит. Идеально для рэпа и танцевальной музыки.
                                    </div>
                                 </span>
                              </span>
                              <p className="text-[10px] text-slate-500">Соблюдение слогов для попадания в бит.</p>
                           </label>
                        </div>
                     </div>
                  )}
                  {request.language !== 'Instrumental' && (<div><label className="text-xs text-slate-400 mb-2 block">Вокальные теги</label><div className="flex flex-wrap gap-2">{VOCAL_TAGS.map(tag => (<button key={tag} onClick={() => toggleVocalTag(tag)} className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all ${request.vocalTags.includes(tag) ? 'bg-fuchsia-600 text-white border-fuchsia-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-500'}`}>{tag}</button>))}</div></div>)}
               </>
            )}
          </div>
        )}

        {activeTab === 'album' && !isJingle && !isChorus && (
           <div className="space-y-6 animate-fade-in">
              <div className="bg-fuchsia-900/20 border border-fuchsia-500/30 rounded-xl p-4 text-center"><h3 className="text-fuchsia-400 font-bold text-lg mb-2 flex items-center justify-center gap-2"><Library className="w-5 h-5" />Album Architect</h3><p className="text-xs text-slate-300">Создайте план для целого альбома из 5 треков с единым стилем.</p></div>
              <div className="space-y-4">
                 <div className="bg-slate-900 p-4 rounded-xl border border-slate-700"><label className="text-xs text-slate-400 font-bold mb-2 block">Концепция Альбома</label><textarea value={request.topic} onChange={(e) => handleChange('topic', e.target.value)} placeholder="Например: 'Киберпанк-опера о восстании машин'..." className="w-full h-20 bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm text-white outline-none resize-none" /><div className="mt-4 pt-4 border-t border-slate-800"><label className="text-xs text-fuchsia-400 font-bold mb-2 block flex items-center gap-2"><Hourglass className="w-3 h-3" />Длительность (Структура)</label><div className="grid grid-cols-3 gap-2">{['Standard', 'Extended', 'Epic'].map((opt) => (<button key={opt} onClick={() => setAlbumDurationPreference(opt as any)} className={`px-2 py-2 text-xs font-bold rounded-lg border transition-all ${albumDurationPreference === opt ? 'bg-fuchsia-900/50 border-fuchsia-500 text-white shadow-lg' : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-slate-300'}`}>{opt === 'Standard' && 'Радио'} {opt === 'Extended' && 'Клуб'} {opt === 'Epic' && 'Эпик'}</button>))}</div></div></div>
                 <button onClick={handleGenerateAlbum} disabled={isGeneratingAlbum || !request.topic} className="w-full py-3 bg-gradient-to-r from-fuchsia-700 to-purple-800 text-white rounded-xl font-bold text-sm hover:from-fuchsia-600 flex items-center justify-center gap-2 shadow-lg shadow-fuchsia-900/40">{isGeneratingAlbum ? (<><Loader2 className="w-4 h-4 animate-spin"/> Проектирование...</>) : (<><Dna className="w-4 h-4"/> Сгенерировать План</>)}</button>
              </div>
              {albumPlan && (<div className="space-y-4 animate-fade-in-up"><div className="flex items-center justify-between border-b border-slate-700 pb-2"><div><h4 className="text-white font-bold">{albumPlan.title}</h4><p className="text-[10px] text-slate-400 max-w-[250px] truncate">{albumPlan.concept}</p></div><div className="text-right"><div className="text-[10px] text-fuchsia-400 font-mono">STYLE DNA OK</div></div></div><div className="space-y-3">{albumPlan.tracks.map((track, idx) => (<div key={track.id} className="bg-slate-800/80 border border-slate-700 rounded-xl p-3 flex flex-col gap-2 hover:border-fuchsia-500/50 transition-colors group"><div className="flex justify-between items-start"><div className="flex gap-3"><div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-fuchsia-600 transition-colors">{idx + 1}</div><div><h5 className="text-sm font-bold text-white">{track.title}</h5><p className="text-[10px] text-fuchsia-300">{track.role} • {track.bpm} BPM</p></div></div><div className="text-[10px] bg-slate-900 px-2 py-1 rounded text-slate-400">{track.mood}</div></div><div className="bg-slate-900/50 p-2 rounded text-[10px] text-slate-300 italic">"{track.storyBeat}"</div><button onClick={() => handleLoadTrackFromAlbum(track, idx)} className="w-full mt-1 py-2 bg-slate-700 hover:bg-fuchsia-700 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2"><PlayCircle className="w-3 h-3" />Загрузить ({track.structureHint.length} блоков)</button></div>))}</div></div>)}
           </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-900/80 backdrop-blur">
        <button 
          onClick={onSubmit} 
          disabled={isLoading || (!request.topic && !isChorus)} 
          className={`w-full py-4 rounded-xl font-bold text-lg uppercase tracking-wider flex items-center justify-center transition-all duration-300 ${isLoading ? 'bg-slate-700 text-slate-400' : isChorus ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-[0_0_20px_rgba(245,158,11,0.5)]' : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_20px_rgba(192,38,211,0.5)]'}`}
        >
          {isLoading ? (
             <span className="animate-pulse">Проектирование...</span>
          ) : (
             <>
               <Wand2 className="w-6 h-6 mr-2" />
               {isJingle ? 'Создать Джингл' : isChorus ? 'Создать Тост/Хит' : request.lyricsMode === 'Extend' ? 'Продолжить трек' : 'Создать v5 Хит'}
             </>
          )}
        </button>
      </div>

      {showLyricsEditor && (<div className="absolute inset-0 z-50 bg-slate-900 flex flex-col animate-fade-in"><div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900"><h3 className="text-sm font-bold text-cyan-400 flex items-center"><Expand className="w-4 h-4 mr-2" />Редактор Текста</h3><button onClick={() => setShowLyricsEditor(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button></div><div className="flex-1 p-4 bg-slate-800"><textarea value={request.lyricsMode === 'Extend' ? (request.extensionContext || '') : (request.ownLyrics || '')} onChange={(e) => handleChange(request.lyricsMode === 'Extend' ? 'extensionContext' : 'ownLyrics', e.target.value)} className="w-full h-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-base text-white resize-none font-mono focus:border-cyan-500 outline-none" placeholder="Пишите текст здесь..." /></div><div className="p-4 border-t border-slate-700 bg-slate-900 flex justify-end"><button onClick={() => setShowLyricsEditor(false)} className="px-4 py-2 bg-cyan-600 text-white rounded font-bold text-sm">Готово</button></div></div>)}

      {showArtistCatalog && (
        <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col animate-fade-in">
          {/* ... (Existing Artist Catalog JSX - Unchanged) ... */}
          <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-900">
            <h3 className="text-sm font-bold text-fuchsia-400 flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Каталог Артистов
            </h3>
            <button onClick={() => setShowArtistCatalog(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 space-y-4 bg-slate-800/50 border-b border-slate-700">
            <div className="flex gap-2">
               <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input 
                    type="text"
                    placeholder="Поиск артиста..."
                    value={artistSearch}
                    onChange={(e) => setArtistSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-600 rounded-lg pl-9 pr-3 py-2 text-sm text-white outline-none"
                    autoFocus
                  />
               </div>
               <button 
                 onClick={handleResetCatalog}
                 className="px-3 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center justify-center border border-slate-600"
                 title="Сбросить фильтры"
               >
                 <RotateCcw className="w-4 h-4" />
               </button>
               <button 
                 onClick={handleRandomArtist}
                 className="px-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-fuchsia-500/20"
                 title="Мне повезет! (Случайный артист)"
               >
                 <Dice5 className="w-5 h-5" />
               </button>
            </div>
            
            <div className="flex flex-col gap-3">
               <div className="flex gap-2 overflow-x-auto pb-1 custom-scrollbar">
                  <div className="flex items-center bg-slate-900 rounded-lg border border-slate-700 px-2 shrink-0">
                    <Globe className="w-3 h-3 text-slate-400 mr-2" />
                    <select 
                      value={artistCountry}
                      onChange={(e) => setArtistCountry(e.target.value)}
                      className="bg-transparent text-xs text-white py-2 outline-none border-none"
                    >
                      {CATALOG_COUNTRIES.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                    </select>
                  </div>

                  <div className="flex items-center bg-slate-900 rounded-lg border border-slate-700 px-2 shrink-0">
                    <Music className="w-3 h-3 text-slate-400 mr-2" />
                    <select 
                      value={artistCategory}
                      onChange={(e) => setArtistCategory(e.target.value)}
                      className="bg-transparent text-xs text-white py-2 outline-none border-none"
                    >
                       {CATALOG_CATEGORIES.map(c => <option key={c} value={c} className="bg-slate-900">{c}</option>)}
                    </select>
                  </div>
               </div>

               {/* Sorting Bar */}
               <div className="flex items-center justify-between border-t border-slate-700 pt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Сортировка:</span>
                    <div className="flex gap-1">
                      <button onClick={() => setArtistSortBy('name')} className={`flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold border transition-all ${artistSortBy === 'name' ? 'bg-fuchsia-600 text-white border-fuchsia-500 shadow-lg shadow-fuchsia-900/40' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'}`}><SortAsc className="w-3 h-3"/> А-Я</button>
                      <button onClick={() => setArtistSortBy('name_desc')} className={`flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold border transition-all ${artistSortBy === 'name_desc' ? 'bg-fuchsia-600 text-white border-fuchsia-500 shadow-lg shadow-fuchsia-900/40' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'}`}><SortDesc className="w-3 h-3"/> Я-А</button>
                      <button onClick={() => setArtistSortBy('country')} className={`hidden sm:flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold border transition-all ${artistSortBy === 'country' ? 'bg-fuchsia-600 text-white border-fuchsia-500 shadow-lg shadow-fuchsia-900/40' : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'}`}><Globe className="w-3 h-3"/> Страна</button>
                    </div>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    <span className="text-white">{filteredArtists.length}</span>
                    <span className="mx-1">/</span>
                    <span>{ARTIST_CATALOG.length}</span>
                  </div>
               </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar grid grid-cols-1 sm:grid-cols-2 gap-3 content-start bg-slate-900">
             {filteredArtists.map((artist, idx) => (
               <div key={idx} className="group bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-fuchsia-500 rounded-xl p-3 transition-all flex flex-col gap-2 h-auto relative">
                 <button onClick={() => handleSelectArtist(artist.name)} className="text-left w-full">
                     <div className="font-bold text-sm text-white truncate w-full group-hover:text-fuchsia-400 transition-colors">{artist.name}</div>
                     <div className="mt-1"><span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-900 text-slate-400 border border-slate-700">{artist.country}</span></div>
                     <div className="text-xs text-slate-400 group-hover:text-slate-300 leading-snug line-clamp-2 mt-1 break-words">{artist.genres}</div>
                 </button>
                 
                 {/* Match Style Button */}
                 <button 
                   onClick={() => handleMatchStyle(artist)}
                   className="mt-1 w-full py-1.5 bg-fuchsia-900/30 hover:bg-fuchsia-600 border border-fuchsia-500/30 hover:border-fuchsia-500 rounded text-[10px] text-fuchsia-300 hover:text-white font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                 >
                    {justMatchedArtist === artist.name ? (
                       <><Check className="w-3 h-3" /> Стиль Применен</>
                    ) : (
                       <><Copy className="w-3 h-3" /> Match Style</>
                    )}
                 </button>
               </div>
             ))}
             {filteredArtists.length === 0 && (<div className="col-span-1 sm:col-span-2 text-center text-slate-500 py-8 text-xs">Артисты не найдены.</div>)}
          </div>
        </div>
      )}

      <PromptDoctorModal isOpen={showDoctor} onClose={() => setShowDoctor(false)} isAnalyzing={isDoctorAnalyzing} result={doctorResult} onApply={handleApplyDoctorFix} currentRequest={request} />
    </div>
  );
};