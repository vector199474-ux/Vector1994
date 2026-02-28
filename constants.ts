import { 
  ChorusType, ChorusVibe, ChorusVoiceType, ChorusStructurePreset, ChorusPersona, ChorusSFX, ChorusGimmick, 
  SongRequest, StructureItem, JingleType, JingleVoice, JingleEnding, JingleIntroLength, JingleVocalStyle,
  Mood, Genre, SongLanguage, StructureBlockType, VoicePreset, AudioFidelity, ReverbLevel, SoundStage,
  ProductionTechnique, Pacing, RhymeScheme, MusicalKey, MusicalScale, TimeSignature, ArtistDef, Preset
} from './types';

import { CIS_ARTISTS } from './data/artists/cis';
import { ROCK_METAL_ARTISTS } from './data/artists/rock';
import { WESTERN_POP_ARTISTS } from './data/artists/pop';
import { HIPHOP_RAP_ARTISTS } from './data/artists/rap';
import { ELECTRONIC_MISC_ARTISTS } from './data/artists/electronic';
import { INDIE_ALT_ARTISTS } from './data/artists/indie';
import { JAZZ_SOUL_ARTISTS } from './data/artists/jazz_soul';
import { WORLD_FOLK_ARTISTS } from './data/artists/world_folk';
import { SOUNDTRACK_ARTISTS } from './data/artists/soundtrack';
import { ASIAN_ARTISTS } from './data/artists/asian';
import { METAL_EXTREME_ARTISTS } from './data/artists/metal_extreme';
import { STAGE_MUSICAL_ARTISTS } from './data/artists/stage_musical';
import { PUNK_SKA_ARTISTS } from './data/artists/punk_ska';
import { RNB_FUNK_ARTISTS } from './data/artists/rnb_funk';
import { LATIN_ARTISTS } from './data/artists/latin';
import { BLUES_COUNTRY_ARTISTS } from './data/artists/blues_country';
import { COMEDY_SPOKEN_ARTISTS } from './data/artists/comedy_spoken';
import { EUROPE_ARTISTS } from './data/artists/europe';
import { VOCALOID_ARTISTS } from './data/artists/vocaloid';
import { OLDIES_ARTISTS } from './data/artists/oldies';
import { INSTRUMENTAL_ARTISTS } from './data/artists/instrumental';
import { GLOBAL_VIBES_ARTISTS } from './data/artists/global_vibes';
import { SPIRITUAL_ARTISTS } from './data/artists/spiritual';
import { ACOUSTIC_CHILL_ARTISTS } from './data/artists/acoustic';
import { EXPERIMENTAL_ARTISTS } from './data/artists/experimental';
import { SYNTH_DARK_ARTISTS } from './data/artists/synth_dark';
import { NEO_PSYCH_ARTISTS } from './data/artists/neo_psych';
import { CABARET_SWING_ARTISTS } from './data/artists/cabaret_swing';
import { MATH_MIDWEST_ARTISTS } from './data/artists/math_midwest';
import { DARK_COUNTRY_ARTISTS } from './data/artists/dark_country';
import { CIS_INDIE_ARTISTS } from './data/artists/cis_indie';
import { MEDIEVAL_FANTASY_ARTISTS } from './data/artists/medieval_fantasy';
import { ATMOSPHERIC_FOCUS_ARTISTS } from './data/artists/atmospheric_focus';
import { KAZAKHSTAN_WAVE_ARTISTS } from './data/artists/kazakhstan_new_wave';
import { EUROVISION_LEGENDS_ARTISTS } from './data/artists/eurovision_legends';

// --- CHORUS (TOAST & HOOKS) CONSTANTS ---
export const CHORUS_TYPES_MAP: Record<ChorusType, string> = {
  // Toasts
  'Birthday': 'День Рождения 🎂',
  'Success': 'Успешная Сделка 💰',
  'NewYear': 'Новый Год 🎄',
  'Farewell': 'Проводы / Увольнение 👋',
  'Casual': 'Просто пьем 🍻',
  'DrinkUp': 'Пьем до дна! (Алко-хит) 🥃',
  'Dance': 'Танцевальный взрыв 💃',
  'Respect': 'Респект / Уважение 🤝',
  'Funny': 'Смешная отбивка 😂',
  'Love': 'О любви (Романтика) ❤️',
  'Money': 'Про деньги (Хит) 💵',
  
  // Hooks (New)
  'TikTok': 'TikTok Trend (Мем/Тренд) 📱',
  'RapHook': 'Melodic Rap Hook (Хит) 🎤',
  'Phonk': 'Gym / Phonk (Мотивация) 💪',
  'Sad': 'Sad / Heartbreak (Грусть) 💔',
  'RadioID': 'Radio ID / Intro Блога 🎙️',
  'Stadium': 'Stadium Chant (Оле-Оле) 🏟️',
  'Ballad': 'Love Ballad (Красивый припев) 🎹'
};

// Keys for categorization in UI
export const CHORUS_TOAST_KEYS: ChorusType[] = ['Birthday', 'Success', 'NewYear', 'Farewell', 'Casual', 'DrinkUp', 'Dance', 'Respect', 'Funny', 'Love', 'Money'];
export const CHORUS_HOOK_KEYS: ChorusType[] = ['TikTok', 'RapHook', 'Phonk', 'Sad', 'RadioID', 'Stadium', 'Ballad'];

export const CHORUS_VIBES_MAP: Record<ChorusVibe, string> = {
  'Folk': 'Застольная (Баян/Гитара)',
  'Anthem': 'Гимн Победителей (Queen Style)',
  'Club': 'Клубный Дэнс (Руки Вверх)',
  'Epic': 'Эпик (Оркестр и Хор)',
  'Retro': 'Ретро Диско 80х',
  'Chanson': 'Душевный Шансон',
  'Phonk': 'Phonk / Drift (Молодежное)',
  'Latin': 'Latin / Reggaeton (Танцы)',
  'HardRock': 'Hard Rock (Брутально)',
  'Jazz': 'Jazz / Lounge (Фон)',
  'Trap': 'Trap / Hip-Hop (Качает)'
};

export const CHORUS_VOICE_MAP: Record<ChorusVoiceType, string> = {
  'Male': 'Мужской (Соло)',
  'Female': 'Женский (Соло)',
  'Choir': 'Хор / Толпа (Crowd)',
  'Duet': 'Дуэт (М+Ж)',
  'Robot': 'Робот / AI',
  'Children': 'Детский Хор'
};

export const CHORUS_STRUCTURE_MAP: Record<ChorusStructurePreset, string> = {
  'Standard': 'Стандарт (Intro-Chorus-Outro)',
  'HypeDrop': 'Hype Drop (Разгон-ДРОП)',
  'ShortHook': 'Короткий Хук (15 сек)'
};

export const CHORUS_PERSONA_MAP: Record<ChorusPersona, string> = {
  'None': 'Обычный (Без образа)',
  'Tamada': 'Тамада (Душевный, С Акцентом)',
  'HypeMC': 'Hype MC (Клубный, Агрессивный)',
  'Trailer': 'Трейлер (Низкий Голос, Эпик)',
  'Opera': 'Оперная Дива (Драматично)',
  'Robot': 'Робот / AI (Глитч, Футуризм)',
  'Karaoke': 'Караоке (Пьяный, Душевный)'
};

export const CHORUS_SFX_MAP: Record<ChorusSFX, string> = {
  'None': 'Нет',
  'GlassClink': 'Звон бокалов 🥂',
  'DrumRoll': 'Барабанная дробь 🥁',
  'AirHorn': 'Air Horn (Горн) 📢',
  'Scratch': 'Vinyl Scratch (Скретч) 💿',
  'MicFeedback': 'Свист микрофона 🎤',
  'CrowdLaugh': 'Смех толпы 😂'
};

export const CHORUS_GIMMICK_MAP: Record<ChorusGimmick, string> = {
  'None': 'Чистый вокал',
  'StadiumChant': 'Стадион (Hey! Ho!) 📣',
  'Whistling': 'Свист (Whistling Hook) 😗',
  'LaLaLa': 'La-La-La / Na-Na-Na 🎵',
  'Stutter': 'Заикание (L-L-Lady) ⚡',
  'Spelling': 'По буквам (R-E-S-P-E-C-T) 🔡',
  'VocalChops': 'Vocal Chops (Нарезка) 🎹'
};

export const DEFAULT_CHORUS_STRUCTURE: StructureItem[] = [
  { id: 'c1', type: 'Intro', voice: 'Default', details: 'Sound of Glasses Clinking' },
  { id: 'c2', type: 'Chorus', voice: 'Crowd', energy: 'High', details: 'Group Sing-along' },
  { id: 'c3', type: 'Outro', voice: 'Default', details: 'Applause and Laughter' }
];

export const DEFAULT_STRUCTURE: StructureItem[] = [
  { id: '1', type: 'Intro', voice: 'Default' },
  { id: '2', type: 'Verse', voice: 'Default' },
  { id: '3', type: 'Chorus', voice: 'Default' },
  { id: '4', type: 'Verse', voice: 'Default' },
  { id: '5', type: 'Chorus', voice: 'Default' },
  { id: '6', type: 'Outro', voice: 'Default' }
];

export const DEFAULT_JINGLE_STRUCTURE: StructureItem[] = [
  { id: 'j1', type: 'Intro', voice: 'Default', details: 'Radio Tuning' },
  { id: 'j2', type: 'Hook', voice: 'Default', energy: 'High' },
  { id: 'j3', type: 'Spoken Word', voice: 'Male', details: 'Host Intro' },
  { id: 'j4', type: 'Outro', voice: 'Default', details: 'Fade Out' }
];

export const DEFAULT_REQUEST: any = {
    mode: 'Song',
    topic: '',
    primaryGenre: 'Synthwave',
    secondaryGenre: '',
    genreMixRatio: 50,
    moodStart: 'Auto',
    moodEnd: 'Auto',
    language: 'Русский',
    structure: DEFAULT_STRUCTURE,
    bpm: 120,
    vocalTags: [],
    lyricsMode: 'Generate',
    pacing: 'Auto',
    rhymeScheme: 'AABB',
    strictRhythm: false,
    excludeTags: '',
    fidelity: 'По умолчанию',
    reverb: 'По умолчанию',
    soundStage: 'По умолчанию',
    productionTechnique: 'По умолчанию',
    // Jingle Defaults
    jingleType: 'Morning Show',
    jingleVoice: 'Professional Male',
    jingleEnding: 'Fade Out',
    jingleIntroLength: 'Short',
    jingleVocalStyle: 'Sung',
    // Chorus Defaults
    chorusCategory: 'Toast', // Default Category
    chorusType: 'Success',
    chorusVibe: 'Folk',
    chorusVoice: 'Choir',
    chorusStructurePreset: 'Standard',
    chorusPersona: 'None',
    chorusSFX: 'None',
    chorusGimmick: 'None',
    enableContrast: false,
    contrastVibe: 'Club',
    companyName: ''
};

export const GOLDEN_PRESETS: Preset[] = [
  {
    id: 'golden-1',
    name: 'Synthwave Drive',
    request: {
      ...DEFAULT_REQUEST,
      topic: 'Night city drive, neon lights, retro future',
      primaryGenre: 'Synthwave',
      moodStart: 'Драйв',
      moodEnd: 'Энергия',
      bpm: 130
    }
  },
  {
    id: 'golden-2',
    name: 'Epic Fantasy',
    request: {
      ...DEFAULT_REQUEST,
      topic: 'Epic battle of dragons and knights',
      primaryGenre: 'Orchestral',
      moodStart: 'Эпичность',
      moodEnd: 'Триумф',
      bpm: 100
    }
  },
  {
    id: 'golden-3',
    name: 'Lo-Fi Chill',
    request: {
      ...DEFAULT_REQUEST,
      topic: 'Rainy window, cozy room, studying',
      primaryGenre: 'Lo-Fi',
      moodStart: 'Чилл',
      moodEnd: 'Спокойствие',
      bpm: 80,
      fidelity: 'Lo-Fi (Низкое)'
    }
  }
];

export const MOODS: Mood[] = [
  'Auto',
  'Рождество', 'Новый Год', 'Зимняя Сказка', 'Уютный Вечер', 'Ожидание Чуда', 
  'Бой Курантов', 'Праздничный Хаос' ,'Мандарины', 'Ледяная Стужа', 'Волшебство',
  'Драйв', 'Меланхолия', 'Эпичность', 'Романтика', 'Агрессия', 'Позитив', 'Мрачность',
  'Киберпанк', 'Нуар', 'Эйфория', 'Ностальгия', 'Саспенс', 'Психоделика', 'Чилл',
  'Хаос', 'Мистика', 'Надежда', 'Отчаяние', 'Гнев', 'Спокойствие', 'Энергия',
  'Мечтательность', 'Грусть', 'Радость', 'Тревога', 'Торжественность', 'Сексуальность',
  'Ирония', 'Сарказм', 'Безумие' ,'Холод', 'Тепло', 'Космос', 'Природа', 'Урбан',
  'Душевная', 'Триумф', 'Катарсис', 'Гротеск', 'Безмятежность', 'Интимность', 'Героизм',
  'Эзотерика', 'Шаманизм' , 'Ритуал', 'Транс', 'Гипноз', 'Астрал', 'Карма',
  'Фонк-Драйв', 'Дрифт', 'Уличные гонки' , 'Ночной город', 'Неоновый дождь',
  'Боевой дух', 'Викинг', 'Славянский дух', 'Ярость', 'Берсерк'
];

export const GENRES: Genre[] = [
  'Rock', 'Pop', 'Hip-Hop', 'Metal', 'Jazz', 'Classical', 'Blues', 'Country', 'Folk', 'Gospel',
  'Electronic', 'Synthwave', 'EDM', 'House', 'Techno', 'Trance', 'Dubstep', 'Drum & Bass', 'Ambient', 'Lo-Fi', 'Industrial',
  'Phonk', 'Hyperpop', 'Glitchcore', 'Vaporwave', 'Dream Pop', 'Shoegaze', 'Bardcore', 'Kawaii Metal', 'Hardbass',
  'R&B', 'Soul', 'Funk', 'Disco', 'Reggae', 'Ska', 'Reggaeton', 'Afrobeat', 'Grime', 'Trap',
  'Indie', 'Punk', 'Grunge', 'Emo', 'Bluegrass', 'Orchestral', 'Opera', 'Gregorian Chant', 'Math Rock', 'Post-Rock',
  'K-Pop', 'J-Pop', 'Latin', 'C-Pop', 'Chanson', 'Russian Rock', 'Bard Song', 'Lezginka', 'Throat Singing', 'Q-Pop'
];

export const LANGUAGES: SongLanguage[] = ['Русский', 'English', 'Instrumental'];

export const STRUCTURE_BLOCK_TYPES: StructureBlockType[] = [
  'Intro', 'Verse', 'Pre-Chorus', 'Chorus', 'Bridge', 'Outro', 'Hook', 'Instrumental', 'Interlude',
  'Drop', 'Bass Drop', 'Pre-Drop', 'Build Up', 'Break', 'Breakdown', 'Silence', 'Transition', 'Fade Out', 'Big Finish',
  'Solo', 'Spoken Word', 'Dialogue', 'News Report', 'Atmosphere'
];

export const BLOCK_LABELS: Record<StructureBlockType, string> = {
  'Intro': 'Вступление (Intro)',
  'Verse': 'Куплет (Verse)',
  'Pre-Chorus': 'Пре-хорус',
  'Chorus': 'Припев (Chorus)',
  'Bridge': 'Бридж (Bridge)',
  'Outro': 'Финал (Outro)',
  'Hook': 'Хук (Hook)',
  'Instrumental': 'Инструментал',
  'Interlude': 'Интерлюдия (Interlude)',
  'Drop': 'Дроп (Drop)',
  'Bass Drop': 'Бас Дроп 🔥',
  'Pre-Drop': 'Разгон (Pre-Drop)',
  'Build Up': 'Нарастание (Build)',
  'Break': 'Брейк (Break)',
  'Breakdown': 'Спад / Яма',
  'Silence': 'Тишина (Stop) 🤫',
  'Transition': 'Переход',
  'Fade Out': 'Затухание 📉',
  'Big Finish': 'Эпичный Финал 💥',
  'Solo': 'Соло 🎸',
  'Spoken Word': 'Речь / Читка',
  'Dialogue': 'Диалог',
  'News Report': 'Новости',
  'Atmosphere': 'Атмосфера ✨'
};

export interface SoundDefinition {
  value: string;
  label: string;
  category: string;
}

export const SOLO_INSTRUMENTS_LIST: SoundDefinition[] = [
  // ... (Keeping all instruments) ...
  { value: 'Electric Guitar', label: 'Электрогитара', category: 'Рок / Метал' },
  { value: 'Heavy Metal Guitar', label: 'Метал Гитара (Distortion)', category: 'Рок / Метал' },
  { value: 'Bass Guitar', label: 'Бас-гитара', category: 'Рок / Метал' },
  { value: 'Slap Bass', label: 'Слэп-бас', category: 'Рок / Метал' },
  { value: 'Fuzz Bass', label: 'Фузз-бас', category: 'Рок / Метал' },
  { value: 'Drum Solo', label: 'Барабанное соло', category: 'Рок / Метал' },
  { value: 'Acoustic Guitar', label: 'Акустическая гитара', category: 'Рок / Метал' },
  { value: '12-String Guitar', label: '12-струнная гитара', category: 'Рок / Метал' },
  { value: 'Piano', label: 'Фортепиано', category: 'Классика' },
  { value: 'Violin', label: 'Скрипка', category: 'Классика' },
  { value: 'Cello', label: 'Виолончель', category: 'Классика' },
  { value: 'Flute', label: 'Флейта', category: 'Классика' },
  { value: 'Oboe', label: 'Гобой', category: 'Классика' },
  { value: 'Clarinet', label: 'Кларнет', category: 'Классика' },
  { value: 'Orchestral Hit', label: 'Оркестровый удар', category: 'Классика' },
  { value: 'Harp', label: 'Арфа', category: 'Классика' },
  { value: 'Trumpet', label: 'Труба', category: 'Классика' },
  { value: 'Trombone', label: 'Тромбон', category: 'Классика' },
  { value: 'Organ', label: 'Орган (Церковный)', category: 'Классика' },
  { value: 'Synthesizer', label: 'Синтезатор', category: 'Электроника' },
  { value: '808 Bass', label: '808 Бас', category: 'Электроника' },
  { value: 'Reese Bass', label: 'Reese Bass (D&B)', category: 'Электроника' },
  { value: 'Acid 303', label: 'Acid 303', category: 'Электроника' },
  { value: 'Synth Arpeggio', label: 'Синт-Арпеджио', category: 'Электроника' },
  { value: 'SuperSaw', label: 'SuperSaw (Trance)', category: 'Электроника' },
  { value: 'Dubstep Wobble', label: 'Вобл-бас', category: 'Электроника' },
  { value: 'Theremin', label: 'Терменвокс', category: 'Электроника' },
  { value: 'Chiptune Synth', label: '8-бит Синт', category: 'Электроника' },
  { value: 'Vocoder', label: 'Вокодер', category: 'Электроника' },
  { value: 'Saxophone', label: 'Саксофон (Тенор)', category: 'Джаз / Блюз' },
  { value: 'Alto Saxophone', label: 'Саксофон (Альт)', category: 'Джаз / Блюз' },
  { value: 'Jazz Piano', label: 'Джазовое пианино', category: 'Джаз / Блюз' },
  { value: 'Double Bass', label: 'Контрабас', category: 'Джаз / Блюз' },
  { value: 'Harmonica', label: 'Губная гармошка', category: 'Джаз / Блюз' },
  { value: 'Hammond Organ', label: 'Орган Хаммонда', category: 'Джаз / Блюз' },
  { value: 'Vibraphone', label: 'Вибрафон', category: 'Джаз / Блюз' },
  { value: 'Accordion', label: 'Аккордеон / Баян', category: 'Фолк / Этника' },
  { value: 'Balalaika', label: 'Балалайка', category: 'Фолк / Этника' },
  { value: 'Domra', label: 'Домра', category: 'Фолк / Этника' },
  { value: 'Gusli', label: 'Гусли', category: 'Фолк / Этника' },
  { value: 'Bagpipes', label: 'Волынка', category: 'Фолк / Этника' },
  { value: 'Sitar', label: 'Ситар', category: 'Фолк / Этника' },
  { value: 'Koto', label: 'Кото (Япония)', category: 'Фолк / Этника' },
  { value: 'Shamisen', label: 'Сямисэн', category: 'Фолк / Этника' },
  { value: 'Spanish Guitar', label: 'Испанская гитара', category: 'Фолк / Этника' },
  { value: 'Duduk', label: 'Дудук (Армения)', category: 'Фолк / Этника' },
  { value: 'Zurna', label: 'Зурна', category: 'Фолк / Этника' },
  { value: 'Erhu', label: 'Эрху (Китай)', category: 'Фолк / Этника' },
  { value: 'Kalimba', label: 'Калимба', category: 'Фолк / Этника' },
  { value: 'Hang Drum', label: 'Ханг (Handpan)', category: 'Фолк / Этника' },
  { value: 'Banjo', label: 'Банджо', category: 'Фолк / Этника' },
  { value: 'Ukulele', label: 'Укулеле', category: 'Фолк / Этника' },
  { value: 'Ocarina', label: 'Окарина', category: 'Фолк / Этника' },
  { value: 'Pan Flute', label: 'Флейта Пана', category: 'Фолк / Этника' },
  { value: 'Didgeridoo', label: 'Диджериду', category: 'Фолк / Этника' },
  { value: 'Taiko Drums', label: 'Тайко (Барабаны)', category: 'Фолк / Этника' },
];

export const ATMOSPHERIC_SOUNDS_LIST: SoundDefinition[] = [
  // ... (Keeping all sounds) ...
  { value: 'Rainstorm', label: 'Ливень / Шторм', category: 'Природа' },
  { value: 'Thunder', label: 'Гром', category: 'Природа' },
  { value: 'Gentle Rain', label: 'Легкий дождь', category: 'Природа' },
  { value: 'Ocean Waves', label: 'Океанские волны', category: 'Природа' },
  { value: 'Wind Howling', label: 'Завывание ветра', category: 'Природа' },
  { value: 'Blizzard', label: 'Вьюга', category: 'Природа' },
  { value: 'Forest Ambience', label: 'Лес (Птицы)', category: 'Природа' },
  { value: 'Jungle Sounds', label: 'Джунгли', category: 'Природа' },
  { value: 'Night Crickets', label: 'Ночные сверчки', category: 'Природа' },
  { value: 'Wolf Howl', label: 'Вой волка', category: 'Природа' },
  { value: 'Crackling Fire', label: 'Треск костра', category: 'Природа' },
  { value: 'City Traffic', label: 'Городской трафик', category: 'Город' },
  { value: 'Police Siren', label: 'Сирена полиции', category: 'Город' },
  { value: 'Subway Train', label: 'Поезд метро', category: 'Город' },
  { value: 'Busy Cafe', label: 'Шум кафе', category: 'Город' },
  { value: 'Stadium Cheer', label: 'Стадион (Ликование)', category: 'Город' },
  { value: 'Church Bells', label: 'Церковные колокола', category: 'Город' },
  { value: 'Clock Ticking', label: 'Тиканье часов', category: 'Город' },
  { value: 'Battlefield', label: 'Поле боя (далеко)', category: 'Война / Бой' },
  { value: 'Sword Clash', label: 'Звон мечей', category: 'Война / Бой' },
  { value: 'Gunshots', label: 'Выстрелы (далеко)', category: 'Война / Бой' },
  { value: 'Marching Boots', label: 'Марш солдат', category: 'Война / Бой' },
  { value: 'Dragon Roar', label: 'Рев дракона', category: 'Фэнтези / Магия' },
  { value: 'Magic Chimes', label: 'Магические колокольчики', category: 'Фэнтези / Магия' },
  { value: 'Dungeon Ambience', label: 'Эхо подземелья', category: 'Фэнтези / Магия' },
  { value: 'Spaceship Hum', label: 'Гул корабля', category: 'Космос / Sci-Fi' },
  { value: 'Computer Beeps', label: 'Звуки компьютера', category: 'Космос / Sci-Fi' },
  { value: 'Laser Zaps', label: 'Лазеры', category: 'Космос / Sci-Fi' },
  { value: 'Warp Drive', label: 'Варп-двигатель', category: 'Космос / Sci-Fi' },
  { value: 'Alien Landscape', label: 'Инопланетный фон', category: 'Космос / Sci-Fi' },
  { value: 'Robot Glitch', label: 'Глитч робота', category: 'Космос / Sci-Fi' },
  { value: 'Creepy Whisper', label: 'Жуткий шепот', category: 'Хоррор' },
  { value: 'Heartbeat', label: 'Стук сердца', category: 'Хоррор' },
  { value: 'Rusty Door', label: 'Скрип двери', category: 'Хоррор' },
  { value: 'Screams', label: 'Крики', category: 'Хоррор' },
  { value: 'Ghostly Drone', label: 'Призрачный гул', category: 'Хоррор' },
  { value: 'Factory Machinery', label: 'Заводские станки', category: 'Индустриальный' },
  { value: 'Steam Hiss', label: 'Шипение пара', category: 'Индустриальный' },
  { value: 'Metal Clang', label: 'Лязг металла', category: 'Индустриальный' },
  { value: 'Welding', label: 'Сварка', category: 'Индустриальный' },
  { value: 'Page Turning', label: 'Шелест страниц', category: 'ASMR / Уют' },
  { value: 'Keyboard Typing', label: 'Печать на клавиатуре', category: 'ASMR / Уют' },
  { value: 'Cat Purring', label: 'Мурчание кота', category: 'ASMR / Уют' },
  { value: 'Footsteps on Snow', label: 'Шаги по снегу', category: 'ASMR / Уют' },
  { value: 'Stadium Reverb', label: 'Стадионное эхо (Stadium Reverb)', category: 'Пространство / Эффекты' },
  { value: 'Intimate Room', label: 'Камерная комната (Intimate Room)', category: 'Пространство / Эффекты' },
  { value: 'Ethereal Echo', label: 'Эфирное эхо (Ethereal Echo)', category: 'Пространство / Эффекты' },
  { value: 'Binaural 3D', label: 'Бинауральное 3D (Binaural 3D)', category: 'Пространство / Эффекты' },
  { value: 'Vinyl Crackle', label: 'Виниловый треск', category: 'Ретро / Lo-Fi' },
  { value: 'Tape Saturation', label: 'Пленочная сатурация (Tape Saturation)', category: 'Ретро / Lo-Fi' },
  { value: 'Lo-Fi Filter', label: 'Lo-Fi Фильтр', category: 'Ретро / Lo-Fi' },
  { value: 'Underwater Muffled', label: 'Под водой (Приглушенно)', category: 'Ретро / Lo-Fi' },
  { value: 'Tape Hiss', label: 'Шум пленки', category: 'Ретро / Lo-Fi' },
  { value: 'Radio Tuning', label: 'Настройка радио', category: 'Ретро / Lo-Fi' },
  { value: 'Crowd Cheers', label: 'Ликование толпы', category: 'Город' },
];

export const VOICE_PRESETS: VoicePreset[] = [
  'Default', 'Male', 'Female', 'Duet', 'Choir', 'Whisper', 'Shout', 'Gritty', 'Ethereal', 'Robot', 'Crowd'
];

export const AUDIO_FIDELITIES: AudioFidelity[] = [
  'По умолчанию', 'Lo-Fi (Низкое)' , 'Винтажная плёнка', 'Студийный Мастер', 'Живое выступление', 'Домашняя запись', 'Граммофон', 'Broadcast (Radio)'
];

export const REVERB_LEVELS: ReverbLevel[] = [
  'По умолчанию', 'Сухой (Dry)', 'Естественный', 'Студия', 'Большая комната' ,'Зал (Hall)', 'Эфирный (Ethereal)', 'Влажный (Wet)'
];

export const SOUND_STAGES: SoundStage[] = [
  'По умолчанию', 'Широкое стерео', 'Моно', 'Стена звука', 'Камерный/Интимный', '3D Пространство'
];

export const PRODUCTION_TECHNIQUES: ProductionTechnique[] = [
  'По умолчанию', 'Сухой вокал', 'Сильный Sidechain', 'Перегруз (Distortion)' , 'Кристально чистый', 'Грязный (Muddy)', 'Автотюн'
];

export const PACING_LEVELS: Pacing[] = ['Auto', 'Slow / Minimal', 'Balanced', 'Rapid / Dense', 'Chaotic'];
export const RHYME_SCHEMES: RhymeScheme[] = ['AABB', 'ABAB', 'AABA', 'Free Verse', 'Complex (Rap)'];

export const MUSICAL_KEYS: MusicalKey[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const MUSICAL_SCALES: MusicalScale[] = ['Major', 'Minor', 'Harmonic Minor', 'Pentatonic'];
export const TIME_SIGNATURES: TimeSignature[] = ['4/4', '3/4 (Waltz)', '6/8 (Ballad)', '5/4 (Complex)', '7/8 (Math)', '12/8 (Blues)'];

export const VOCAL_TAGS = [
  'Whisper', 'Shout', 'Male Vocals', 'Female Vocals', 'Duet', 'Choir', 'Echo', 'Spoken Word', 'Giggle', 'Sigh', 'Vocal Fry', 'Belting', 'Falsetto', 'Opera'
];

// ... Mapped Jingle Constants (JINGLE_TYPE_MAP etc) ...
export const JINGLE_TYPE_MAP: Record<JingleType, string> = {
  'Morning Show': 'Утреннее Шоу (Бодрое)',
  'News Alert': 'Срочные Новости (Тревожное)',
  'Podcast Intro': 'Подкаст Интро (Разговорное)',
  'DJ Drop': 'DJ Drop (Клубное)',
  'Transition': 'Перебивка (Короткая)',
  'Commercial': 'Реклама (Позитив)',
  'Late Night': 'Ночной Эфир (Релакс)',
  'YouTube Intro': 'YouTube / Влог (Трендовое)',
  'Twitch Alert': 'Twitch / Стрим Алерт',
  'Game Over': 'Game Over (8-bit)',
  'Level Up': 'Level Up (Победа)',
  'Weather Report': 'Прогноз Погоды (Легкое)',
  'Traffic Update': 'Пробки / Дороги (Ритмичное)',
  'Sale Announcement': 'Распродажа! (Агрессивное)',
  'Audio Logo': 'Аудио Логотип (Бренд)'
};

export const JINGLE_VOICE_MAP: Record<JingleVoice, string> = {
  'Professional Male': 'Проф. Диктор (Мужской)',
  'Energetic Female': 'Энергичный (Женский)',
  'Hype Man': 'Hype Man (Клубный MC)',
  'Soft Whisper': 'Мягкий Шепот (ASMR)',
  'Robot/AI': 'Робот / ИИ Голос',
  'Radio Duo': 'Радио Дуэт (М+Ж)',
  'Santa Claus': 'Санта Клаус (Праздничный)',
  'Kids Group': 'Детский Хор (Мило)'
};

export const JINGLE_ENDING_MAP: Record<JingleEnding, string> = {
  'Fade Out': 'Плавное затухание',
  'Hard Stop': 'Резкий стоп (Cut)',
  'Echo Trail': 'Эхо в конце',
  'Explosion': 'Взрыв / Импакт',
  'Loopable': 'Зацикленный (Loop)',
  'Giggle': 'Смех / Джингл-беллс'
};

export const JINGLE_INTRO_LENGTH_MAP: Record<JingleIntroLength, string> = {
  'None': 'Нет (Сразу голос)',
  'Short': 'Короткое (5-10 сек)',
  'Medium': 'Среднее (10-20 сек)',
  'Long': 'Длинное (Разогрев)'
};

export const JINGLE_VOCAL_STYLE_MAP: Record<JingleVocalStyle, string> = {
  'Sung': 'Вокал (Пение/Джингл)',
  'Spoken': 'Диктор (Спокойная речь)',
  'Rap': 'Рэп / Читка',
  'Mixed': 'Смешанный (Речь + Вокал)'
};

export const ARTIST_CATALOG: ArtistDef[] = [
  ...CIS_ARTISTS,
  ...ROCK_METAL_ARTISTS,
  ...WESTERN_POP_ARTISTS,
  ...HIPHOP_RAP_ARTISTS,
  ...ELECTRONIC_MISC_ARTISTS,
  ...INDIE_ALT_ARTISTS,
  ...JAZZ_SOUL_ARTISTS,
  ...WORLD_FOLK_ARTISTS,
  ...SOUNDTRACK_ARTISTS,
  ...ASIAN_ARTISTS,
  ...METAL_EXTREME_ARTISTS,
  ...STAGE_MUSICAL_ARTISTS,
  ...PUNK_SKA_ARTISTS,
  ...RNB_FUNK_ARTISTS,
  ...LATIN_ARTISTS,
  ...BLUES_COUNTRY_ARTISTS,
  ...COMEDY_SPOKEN_ARTISTS,
  ...EUROPE_ARTISTS,
  ...VOCALOID_ARTISTS,
  ...OLDIES_ARTISTS,
  ...INSTRUMENTAL_ARTISTS,
  ...GLOBAL_VIBES_ARTISTS,
  ...SPIRITUAL_ARTISTS,
  ...ACOUSTIC_CHILL_ARTISTS,
  ...EXPERIMENTAL_ARTISTS,
  ...SYNTH_DARK_ARTISTS,
  ...NEO_PSYCH_ARTISTS,
  ...CABARET_SWING_ARTISTS,
  ...MATH_MIDWEST_ARTISTS,
  ...DARK_COUNTRY_ARTISTS,
  ...CIS_INDIE_ARTISTS,
  ...MEDIEVAL_FANTASY_ARTISTS,
  ...ATMOSPHERIC_FOCUS_ARTISTS,
  ...KAZAKHSTAN_WAVE_ARTISTS,
  ...EUROVISION_LEGENDS_ARTISTS
];

export const CATALOG_COUNTRIES = [
  'Все страны', 'США', 'Великобритания', 'Россия', 'СССР', 'Украина', 'Казахстан', 'Беларусь', 
  'Италия', 'Франция', 'Германия', 'Швеция', 'Финляндия', 'Норвегия', 'Испания', 'Ямайка', 'Куба', 'Пуэрто-Рико', 'Колумбия', 'Нигерия',
  'Япония', 'Южная Корея', 'Китай', 'Сингапур', 'Тайвань', 'Индия', 'Канада', 'Австралия', 'Ирландия', 'Швейцария', 'Польша', 'Бельгия', 'Аргентина', 'Греция', 'Грузия', 'Армения', 'Азербайджан', 'Израиль', 'Филиппины', 'Бразилия', 'Мексика', 'Панама', 'Доминикана', 'Венесуэла', 'Новая Зеландия',
  'Австрия', 'Дания', 'Исландия', 'Пакистан', 'Хорватия', 'Египет', 'Ливан', 'Турция', 'Марокко', 'Палестина', 'ЮАР', 'ДР Конго', 'Бенин', 'Сенегал', 'Мали', 'Нигер', 'Эстония', 'Словакия', 'Тайланд'
];

export const CATALOG_CATEGORIES = [
  'Все жанры', 'Caucasian Pop', 'Chanson', 'Lezginka', 'Phonk', 'Post-Punk', 'Metalcore', 
  'Synth-Pop', 'Trap', 'Eurodance', 'Rus Rock', 'Bard', 'Romance', 'Schlager', 
  'Nu Metal', 'Lo-Fi', 'Grime', 'City Pop', 'Visual Kei', 'Traditional/Folk', 'Throat Singing',
  'Folk Rave/Hardbass', 'Rock/Metal', 'Pop', 'Rap/Hip-Hop', 'Electronic', 'Indie/Alt', 'Classic/Orchestral', 'Jazz/Soul', 'Folk/Ethnic',
  'Children/Kids', 'K-Pop', 'Vocaloid', 'Euro-Pop', 'Oldies', 'Q-Pop'
];

export const ARTIST_CATALOG_SORT_MODES = [
  { value: 'name', label: 'По Алфавиту (А-Я)' },
  { value: 'country', label: 'По Стране' },
  { value: 'category', label: 'По Жанру' }
];