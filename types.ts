
export type Mood = 
  | 'Auto'
  | 'Драйв' | 'Меланхолия' | 'Эпичность' | 'Романтика' | 'Агрессия' | 'Позитив' | 'Мрачность'
  | 'Киберпанк' | 'Нуар' | 'Эйфория' | 'Ностальгия' | 'Саспенс' | 'Психоделика' | 'Чилл'
  | 'Хаос' | 'Мистика' | 'Надежда' | 'Отчаяние' | 'Гнев' | 'Спокойствие' | 'Энергия'
  | 'Мечтательность' | 'Грусть' | 'Радость' | 'Тревога' | 'Торжественность' | 'Сексуальность'
  | 'Ирония' | 'Сарказм' | 'Безумие' | 'Холод' | 'Тепло' | 'Космос' | 'Природа' | 'Урбан'
  | 'Душевная' | 'Триумф' | 'Катарсис' | 'Гротеск' | 'Безмятежность' | 'Интимность' | 'Героизм'
  // Christmas & Winter Moods
  | 'Рождество' | 'Новый Год' | 'Зимняя Сказка' | 'Уютный Вечер' | 'Ожидание Чуда' 
  | 'Бой Курантов' | 'Праздничный Хаос' | 'Мандарины' | 'Ледяная Стужа' | 'Волшебство'
  // New Expanded Moods
  | 'Эзотерика' | 'Шаманизм' | 'Ритуал' | 'Транс' | 'Гипноз' | 'Астрал' | 'Карма'
  | 'Фонк-Драйв' | 'Дрифт' | 'Уличные гонки' | 'Ночной город' | 'Неоновый дождь'
  | 'Боевой дух' | 'Викинг' | 'Славянский дух' | 'Ярость' | 'Берсерк'
  | 'Custom';

// Expanded Genres - Relaxed to string to allow infinite creativity from constants
export type Genre = string;

export type SongLanguage = 'Русский' | 'English' | 'Instrumental';

// Structure & Arranger (Package 5) - Expanded with Dynamic Markers
export type StructureBlockType = 
  | 'Intro' | 'Verse' | 'Chorus' | 'Pre-Chorus' | 'Bridge' | 'Solo' | 'Outro' 
  | 'Drop' | 'Hook' | 'Spoken Word' | 'Dialogue' | 'News Report' 
  | 'Build Up' | 'Silence' | 'Break' | 'Transition' | 'Atmosphere'
  | 'Bass Drop' | 'Breakdown' | 'Instrumental' | 'Fade Out' | 'Big Finish' | 'Pre-Drop' | 'Interlude';

export type VoicePreset = 'Default' | 'Male' | 'Female' | 'Duet' | 'Choir' | 'Whisper' | 'Shout' | 'Gritty' | 'Ethereal' | 'Robot' | 'Crowd';

export type EnergyLevel = 'Low' | 'Mid' | 'High';

export interface StructureItem {
  id: string;
  type: StructureBlockType;
  voice: VoicePreset;
  energy?: EnergyLevel; // NEW: Controls intensity (Low/Mid/High)
  details?: string; // e.g., "Saxophone" for Solo, or specific instructions
}

// Audio Engineering (Translated)
export type AudioFidelity = 'По умолчанию' | 'Lo-Fi (Низкое)' | 'Винтажная плёнка' | 'Студийный Мастер' | 'Живое выступление' | 'Домашняя запись' | 'Граммофон' | 'Broadcast (Radio)';
export type ReverbLevel = 'По умолчанию' | 'Сухой (Dry)' | 'Естественный' | 'Студия' | 'Большая комната' | 'Зал (Hall)' | 'Эфирный (Ethereal)' | 'Влажный (Wet)';
export type SoundStage = 'По умолчанию' | 'Широкое стерео' | 'Моно' | 'Стена звука' | 'Камерный/Интимный' | '3D Пространство';
export type ProductionTechnique = 'По умолчанию' | 'Сухой вокал' | 'Сильный Sidechain' | 'Перегруз (Distortion)' | 'Кристально чистый' | 'Грязный (Muddy)' | 'Автотюн';

// Lyric Flow (Package 7)
export type Pacing = 'Auto' | 'Slow / Minimal' | 'Balanced' | 'Rapid / Dense' | 'Chaotic';
export type RhymeScheme = 'AABB' | 'ABAB' | 'AABA' | 'Free Verse' | 'Complex (Rap)';
export type LyricsMode = 'Generate' | 'Rewrite' | 'Bilingual' | 'Extend';

// Music Theory
export type MusicalKey = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';
export type MusicalScale = 'Major' | 'Minor' | 'Harmonic Minor' | 'Pentatonic';
export type TimeSignature = '4/4' | '3/4 (Waltz)' | '6/8 (Ballad)' | '5/4 (Complex)' | '7/8 (Math)' | '12/8 (Blues)';

// Jingle Specific Types
export type AppMode = 'Song' | 'Jingle' | 'Chorus'; // Added Chorus Mode
// Updated Jingle Types to meaningful English keys for backend, UI maps to Russian labels
export type JingleType = 
  | 'Morning Show' | 'News Alert' | 'Podcast Intro' | 'DJ Drop' | 'Transition' 
  | 'Commercial' | 'Late Night' | 'YouTube Intro' | 'Twitch Alert' | 'Game Over' 
  | 'Level Up' | 'Weather Report' | 'Traffic Update' | 'Sale Announcement' | 'Audio Logo';

export type JingleVoice = 'Professional Male' | 'Energetic Female' | 'Hype Man' | 'Soft Whisper' | 'Robot/AI' | 'Radio Duo' | 'Santa Claus' | 'Kids Group';
export type JingleEnding = 'Fade Out' | 'Hard Stop' | 'Echo Trail' | 'Explosion' | 'Loopable' | 'Giggle';
export type JingleIntroLength = 'None' | 'Short' | 'Medium' | 'Long';
export type JingleVocalStyle = 'Sung' | 'Spoken' | 'Rap' | 'Mixed';

// Chorus (Toast/Hook) Specific Types
export type ChorusCategory = 'Toast' | 'Hook'; // NEW: Divider between drinking songs and viral hooks

export type ChorusType = 
  // Toasts
  | 'Birthday' | 'Success' | 'NewYear' | 'Farewell' | 'Casual' | 'DrinkUp' | 'Dance' | 'Respect' | 'Funny' | 'Love' | 'Money'
  // Hooks
  | 'TikTok' | 'RapHook' | 'Phonk' | 'Sad' | 'RadioID' | 'Stadium' | 'Ballad';

export type ChorusVibe = 'Folk' | 'Anthem' | 'Club' | 'Epic' | 'Retro' | 'Chanson' | 'Phonk' | 'Latin' | 'HardRock' | 'Jazz' | 'Trap';
export type ChorusVoiceType = 'Male' | 'Female' | 'Choir' | 'Duet' | 'Robot' | 'Children';
export type ChorusStructurePreset = 'Standard' | 'HypeDrop' | 'ShortHook';
export type ChorusPersona = 'None' | 'Tamada' | 'HypeMC' | 'Trailer' | 'Opera' | 'Robot' | 'Karaoke';
export type ChorusSFX = 'None' | 'GlassClink' | 'DrumRoll' | 'AirHorn' | 'Scratch' | 'MicFeedback' | 'CrowdLaugh';
export type ChorusGimmick = 'None' | 'StadiumChant' | 'Whistling' | 'LaLaLa' | 'Stutter' | 'Spelling' | 'VocalChops';

export interface SongRequest {
  // Mode Switch
  mode?: AppMode;

  // Concept & Time
  topic: string;
  useInternetSearch?: boolean; // NEW: Real-time web search
  
  // Jingle Specific Fields
  jingleType?: JingleType;
  jingleVoice?: JingleVoice;
  jingleEnding?: JingleEnding;
  jingleIntroLength?: JingleIntroLength; // NEW
  jingleVocalStyle?: JingleVocalStyle; // NEW
  
  showName?: string;
  hostNames?: string;
  stationSlogan?: string;
  guestName?: string;

  // Chorus Specific Fields
  chorusCategory?: ChorusCategory; // NEW v5.5
  chorusType?: ChorusType;
  chorusVibe?: ChorusVibe;
  chorusVoice?: ChorusVoiceType; 
  chorusStructurePreset?: ChorusStructurePreset;
  chorusPersona?: ChorusPersona; // NEW
  chorusSFX?: ChorusSFX; // NEW
  chorusGimmick?: ChorusGimmick; // NEW v5.4 Earworm Engine
  companyName?: string;
  
  // Contrast / Surprise Drop (NEW v5.3)
  enableContrast?: boolean;
  contrastVibe?: ChorusVibe;

  // Style Fusion (Package 6)
  primaryGenre: string;
  secondaryGenre?: string; // Optional mix
  genreMixRatio: number; // 0 to 100 (percentage of secondary)
  customGenre?: string;
  
  // Mood Evolution (Package 6)
  moodStart: string;
  moodEnd: string; // Dynamic shift

  language: SongLanguage;
  
  // Deep Control
  structure: StructureItem[];
  introAmbience?: string; // NEW: Non-musical intro tag
  
  // Style Alchemy
  bpm: number;
  timeSignature?: TimeSignature;
  musicalKey?: MusicalKey;
  musicalScale?: MusicalScale;
  
  soundAlike?: string;
  referenceTrack?: string; // NEW: Specific Track Clone
  vocalOnly?: boolean; // Voice Transfer Feature
  
  excludeTags?: string;
  vocalTags: string[];
  
  // Audio Engineering
  fidelity?: AudioFidelity;
  reverb?: ReverbLevel;
  soundStage?: SoundStage;
  productionTechnique?: ProductionTechnique;

  // Lyrics & Flow (Package 7)
  lyricsMode: LyricsMode;
  pacing: Pacing;
  rhymeScheme: RhymeScheme;
  strictRhythm: boolean; // Syllable Counter Check
  ownLyrics?: string;
  extensionContext?: string;
  extendFromMinute?: string; // NEW: MM:SS context for extension
  secondLanguage?: string;
}

export interface WebSource {
  title: string;
  uri: string;
}

export interface SongResponse {
  id: string;
  timestamp: number;
  title: string;
  style: string;
  negativePrompt: string;
  lyrics: string;
  coverArtPrompt?: string;
  request: SongRequest;
  sources?: WebSource[]; // NEW: For citations
}

// Persona Manager (Package 8)
export interface Preset {
  id: string;
  name: string;
  request: SongRequest;
}

export interface TrackAnalysisResult {
  structure: StructureItem[];
  bpm: number;
  key?: MusicalKey;
  scale?: MusicalScale;
  mood?: Mood;
  genre?: Genre;
  sonicFingerprint?: string; // New: Detailed production tags for cloning
  timeSignature?: TimeSignature; // New: Ensure rhythm matches
  pacing?: Pacing; // New: Ensure flow matches
}

export interface PromptAnalysisResult {
  issues: string[];
  fixedRequest: SongRequest;
  explanation: string;
}

// --- ALBUM ARCHITECT ---
export interface AlbumTrack {
  id: string;
  title: string;
  role: string; // e.g., "Intro / The Setup"
  mood: string;
  bpm: number;
  key?: MusicalKey;
  scale?: MusicalScale;
  storyBeat: string; // Specific narrative for this track
  structureHint: StructureItem[];
  timeSignature?: TimeSignature; // NEW: Fix for "lost rhythm" issue
  pacing?: Pacing; // NEW: Fix for "lost flow" issue
}

export interface AlbumPlan {
  title: string;
  concept: string;
  styleDNA: string; // Shared production tags
  tracks: AlbumTrack[];
}

export interface ArtistDef {
  name: string;
  country: string;
  genres: string;
  category: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}