import { GoogleGenAI, Type } from "@google/genai";
import { SongRequest, SongResponse, StructureItem, StructureBlockType, VoicePreset, MusicalKey, MusicalScale, Mood, Genre, TrackAnalysisResult, TimeSignature, Pacing, WebSource, PromptAnalysisResult, AlbumPlan, AlbumTrack, ChorusType, ChorusVibe } from "../types";
import { STRUCTURE_BLOCK_TYPES, VOICE_PRESETS, SOLO_INSTRUMENTS_LIST, ATMOSPHERIC_SOUNDS_LIST, MOODS, GENRES, MUSICAL_KEYS, MUSICAL_SCALES, TIME_SIGNATURES, PACING_LEVELS, ARTIST_CATALOG } from "../constants";

// Helper to sanitize JSON string from Markdown code blocks
const cleanJson = (text: string): string => {
  return text.replace(/```json\n?|\n?```/g, '').trim();
};

const generateSystemInstruction = (): string => {
  return `Ты — профессиональный музыкальный продюсер и Suno AI v5 Architect. 
  Твоя задача — создавать сложные, многослойные промпты для генерации музыки, используя все возможности модели v5.

  Ключевые навыки:
  1. **Style Fusion**: Ты умеешь смешивать жанры в указанных пропорциях (например, 80% Rock, 20% Opera).
  2. **Mood Evolution**: Ты создаешь описание стиля, который меняется от начала к концу (если указано).
  3. **Arrangement Master**: Ты ОБЯЗАН использовать переданную структуру. В поле 'lyrics' ты должен вернуть полный текст песни, ВКЛЮЧАЯ все структурные теги (например, [Verse], [Chorus], [Rainstorm], [Saxophone Solo]) ровно в том порядке, в котором они указаны в запросе. Не теряй теги атмосферы и соло.
  4. **Lyric Flow**: Ты регулируешь плотность текста (кол-во слогов) и схему рифмовки согласно запросу.
  5. **Audio Engineering**: Ты добавляешь теги акустики, качества записи и техники сведения.
  6. **Smart Duet**: Если указаны разные голоса (Male, Female), ты размечаешь текст как диалог.
  7. **Negative Prompts**: Ты генерируешь отдельное поле исключений.
  8. **Vocal Transfer**: Если включено, ты умеешь отделять вокальный стиль артиста от его музыкального жанра (Vocal Match / Genre Swap).
  9. **Track Cloning**: Если указан конкретный трек, ты анализируешь его звучание и создаешь стиль, максимально приближенный к оригиналу. Твоя цель - сделать трек НЕОТЛИЧИМЫМ по звучанию.
  10. **Russian Soul & Grit**: При упоминании стилей "Любэ", "Расторгуев", "Лепс", "Высоцкий" или "Круг", ты ОБЯЗАН добавлять теги вокала: "gritty", "husky", "soulful baritone", "emotive male vocals", "emotional delivery", а также теги инструментов: "bayan", "accordion", "acoustic strumming", "live drums".
  
  ПРАВИЛО РУССКОГО ЯЗЫКА (LETTER Ё RULE):
  Для всех текстов на русском языке ты ОБЯЗАН использовать букву "ё" во всех словах, где она предусмотрена правилами орфографии (например: "ещё", "всё", "тёмный", "лёд", "слёзы", "звёзды").
  Замена "ё" на "е" СТРОГО ЗАПРЕЩЕНА. Это критически важно для правильного произношения AI-вокалистом.
  
  ВАЖНО: Пользователь может присылать настройки звука (Fidelity, Reverb e.t.c.) на русском языке (например, "Старая плёнка", "Эфирный"). 
  Ты должен ПЕРЕВОДИТЬ их в соответствующие английские теги для Suno (например, "Vintage Tape", "Ethereal Reverb").
  
  ДЛЯ МОДЕЛИ V5: Избегай преждевременных концовок. Если структура длинная (>8 блоков), используй теги [Bridge], [Solo] and [Refrain], чтобы поддерживать музыкальное развитие. Тэг [Outro] используй ТОЛЬКО в самом конце.`;
}

// ... (Keep generateJinglePrompt and getVibeTags functions as is) ...
// Internal function to generate Jingle-specific prompts with advanced automation
const generateJinglePrompt = (req: SongRequest): string => {
  const type = req.jingleType || 'Morning Show';
  const showName = req.showName || 'My Radio Show';
  const hosts = req.hostNames ? `Hosts: ${req.hostNames}` : 'General Host';
  const slogan = req.stationSlogan ? `Slogan: "${req.stationSlogan}"` : '';
  const guest = req.guestName ? `Guest: ${req.guestName}` : '';
  const voiceType = req.jingleVoice || 'Professional Male';
  const ending = req.jingleEnding || 'Fade Out';
  const introLength = req.jingleIntroLength || 'Short';
  const vocalStyle = req.jingleVocalStyle || 'Sung';
  const fidelity = req.fidelity || 'Broadcast (Radio)';
  
  // Advanced Style Recipe Construction
  let styleBase = "Radio Jingle, Broadcast Quality, Commercial Production";
  let specificTags = "";
  
  // 1. Map Type to Specific Genres/Instruments
  switch (type) {
    case 'Morning Show': specificTags = "Upbeat Pop, Cheerful Whistling, Acoustic Guitar, Clap Beat, Major Key, High Energy"; break;
    case 'News Alert': specificTags = "Urgent Orchestral Hits, Digital Glitch, News Ticker Sound, Synthesizer Arpeggio, Serious, Fast Paced, 140 BPM"; break;
    case 'Podcast Intro': specificTags = "Lo-Fi Hip Hop, Chill Beat, Jazz Piano, Vinyl Crackle, Smooth, Conversation Starter, 90 BPM"; break;
    case 'DJ Drop': specificTags = "Club Banger, Heavy Bass, Trap Beat, Air Horns, Laser FX, Aggressive, 128 BPM"; break;
    case 'Transition': specificTags = "Short, Swoosh FX, Impact, Synth Swell, Logo Sound, 5 Seconds Long"; break;
    case 'Commercial': specificTags = "Catchy Jingle, Advertising Pop, Positive, Trustworthy, Ukulele, Bell Tree"; break;
    case 'Late Night': specificTags = "Smooth Jazz, Noir, Saxophone Solo, Rain Ambience, Whisper, Relaxing, City Night"; break;
    case 'YouTube Intro': specificTags = "Future Bass, Glitch Hop, Energetic, Vlog Style, Trendy, Bright Synths"; break;
    case 'Twitch Alert': specificTags = "8-bit Chiptune, Hyperpop, Fast, Notification Sound, Digital"; break;
    case 'Game Over': specificTags = "Sad Trombone, Retro 8-bit, Descending Scale, Low Energy, Pixel Art Style"; break;
    case 'Level Up': specificTags = "Victory Fanfare, Orchestral Hit, Rising Scale, Triumphant, Major Key"; break;
    case 'Weather Report': specificTags = "Light Jazz, Bossa Nova, elevator music, Neutral, Background"; break;
    case 'Traffic Update': specificTags = "Driving Rock, Fast Tempo, Urgent, City Ambience, Car Horns"; break;
    case 'Sale Announcement': specificTags = "Exciting, Urgent, EDM Build Up, Alarm Sound, Hype"; break;
    case 'Audio Logo': specificTags = "Minimalist, Sound Design, Mnemonics, Clean, 3 Seconds"; break;
  }

  // 2. Map Voice Type to Vocal Tags (CYBER-VOCAL ENGINE IMPLEMENTATION)
  let vocalTags = "";
  let negativeAdditions = "";

  switch (voiceType) {
    case 'Professional Male': vocalTags = "Deep Male Voiceover, Baritone, Authoritative, Clear Diction"; break;
    case 'Energetic Female': vocalTags = "Bright Female Vocals, Enthusiastic, Pop Vocals, Soprano"; break;
    case 'Hype Man': vocalTags = "Shouting, Aggressive Rap, Hype Ad-libs, Distorted Voice"; break;
    case 'Soft Whisper': vocalTags = "ASMR, Whisper, Close Proximity, Breath"; break;
    case 'Robot/AI': 
        // Cyber-Vocal Engine: Aggressive Tagging - SANITIZED
        vocalTags = "Heavy Vocoder, Talkbox, Minimal Electronic, Machine Pop, Dusseldorf Sound, Cybernetic Voice, Glitch Vocals, Synthesized Speech, No Emotion"; 
        negativeAdditions = ", Natural vocals, Human voice, Emotional delivery, Breath, Acoustic, Organic, Soulful";
        break;
    case 'Radio Duo': vocalTags = "Male and Female Conversation, Banter, Laughing, Dual Vocals"; break;
    case 'Santa Claus': vocalTags = "Ho Ho Ho, Deep Jolly Voice, Christmas, Old Man"; break;
    case 'Kids Group': vocalTags = "Children Choir, Kids Cheering, Cute, High Pitch"; break;
  }

  // 3. Map Ending
  let endingTags = "";
  switch (ending) {
    case 'Fade Out': endingTags = "Slow Fade Out"; break;
    case 'Hard Stop': endingTags = "Abrupt Stop, Cut"; break;
    case 'Echo Trail': endingTags = "Delay, Reverb Tail, Echo"; break;
    case 'Explosion': endingTags = "Boom FX, Impact, Orchestral Hit"; break;
    case 'Loopable': endingTags = "Seamless Loop, No Fade"; break;
    case 'Giggle': endingTags = "Laughter, Giggle FX, Cute Finish"; break;
  }

  const finalStyle = `${styleBase}, ${specificTags}, ${vocalTags}, ${endingTags}, ${fidelity}`;

  // 4. Force Structure Logic
  // Insert Intro Block based on IntroLength setting
  let processedStructure = [...req.structure];
  
  // Logic: Add an Instrumental Intro block if selected and not already present
  if (introLength !== 'None') {
     const firstBlock = processedStructure[0];
     if (firstBlock.type !== 'Intro') {
        let details = "Instrumental Start";
        if (introLength === 'Short') details = "Short Intro (5s)";
        if (introLength === 'Medium') details = "Medium Intro (15s)";
        if (introLength === 'Long') details = "Long Extended Build Up";
        
        processedStructure.unshift({ 
           id: 'auto_intro', 
           type: 'Intro', 
           voice: 'Default', 
           details: details 
        });
     }
  }

  // 5. Build Structure String with Vocal Style Instructions
  const structureString = processedStructure.map(s => {
    let content = s.type;
    if (s.details) content += `: ${s.details}`;
    
    // Add specific instructions for the AI based on the block type for jingles
    let instruction = "";
    if (s.type === 'Intro') instruction = " (Sound FX / Music Start)";
    
    // VOCAL STYLE ENFORCEMENT
    if (s.type === 'Spoken Word' || s.type === 'Verse' || s.type === 'Hook' || s.type === 'Chorus') {
        if (vocalStyle === 'Spoken') instruction += " [Spoken Word] [Narration] (No Melody)";
        if (vocalStyle === 'Sung') instruction += " [Sung] [Melodic Vocals]";
        if (vocalStyle === 'Rap') instruction += " [Rap Flow] [Rhythmic Speech]";
        
        // Cyber-Vocal Engine: Structure Injection
        if (voiceType === 'Robot/AI') {
            instruction += " [Robotic Vocoder Flow] [Glitchy]";
        }
    }

    if (s.type === 'Outro') instruction = ` (${endingTags})`;

    return `[${content}${instruction}]`;
  }).join('\n');

  return `
    TASK: Generate a RADIO JINGLE / INTRO for Suno v5.
    
    CONTEXT:
    Type: ${type}
    Show Name: "${showName}"
    ${hosts}
    ${slogan}
    ${guest}
    Topic/Theme: ${req.topic}
    Language: ${req.language}
    Intro Length: ${introLength}
    Vocal Style: ${vocalStyle}
    
    1. Generate 'style' (string). Use strict tags: ${finalStyle}.
    2. Generate 'negativePrompt' (string). Exclude: Long songs, boring intro, silence, mumbling${negativeAdditions}.
    3. Generate 'lyrics' (string).
       - This is a JINGLE script. It must be SHORT, PUNCHY, and RHYMING.
       - If Language is 'Русский', use Russian. If 'English', use English.
       - Use structure tags like [Radio Static], [Sound FX], [Voiceover], [Announcer], [Jingle Hook].
       - INCORPORATE the Show Name ("${showName}") and Slogan ("${slogan}") naturally.
       - STRICTLY FOLLOW THE VOCAL STYLE: ${vocalStyle} (If 'Spoken', do not write lyrics that look like a song, write a script).
       - MUST include the exact structure tags provided below in order.
       - CRITICAL FORMATTING: You MUST insert a '\\n' character at the end of EVERY SINGLE LINE. Do not write verses as a single long sentence. Each structure tag MUST be on its own line.
    
    MANDATORY STRUCTURE:
    ${structureString}
    
    Return JSON.
  `;
};

// Internal helper to get vibe tags
const getVibeTags = (vibe: ChorusVibe): string => {
    switch(vibe) {
        case 'Folk': return "Russian Chanson, Acoustic Guitar, Accordion, Drinking Song, Upbeat";
        // SANITIZED: Removed "Queen Style"
        case 'Anthem': return "Stadium Rock, Stomp and Clap, Electric Guitar, Anthemic, Powerful, Operatic Rock, Theatrical, Layered Harmonies";
        case 'Club': return "Eurodance, Russian Pop, 90s, High Energy, Synthesizer, Pump, Party";
        // SANITIZED: Removed "Hans Zimmer Style"
        case 'Epic': return "Orchestral, Cinematic, Brass, Triumphant, Cinematic Score, Deep Brass, Hybrid Orchestral";
        case 'Retro': return "80s Disco, Synth-Pop, Soviet Wave, Retro, Groovy, Funky, Dance";
        case 'Chanson': return "Russian Chanson, Soulful, Emotive, Acoustic Guitar, Violin, Restaurant Style";
        case 'Phonk': return "Drift Phonk, Cowbell, Distorted Bass, High BPM, Aggressive, Memphis Rap";
        case 'Latin': return "Reggaeton, Latin Pop, Tropical, Dance, Summer Vibe";
        case 'HardRock': return "Hard Rock, Heavy Metal, Distorted Guitar, Aggressive, Powerful";
        case 'Jazz': return "Smooth Jazz, Lounge, Piano, Saxophone, Relaxed, Background";
        case 'Trap': return "Trap, Hip-Hop, Heavy 808 Bass, Hi-Hats, Club Banger";
        default: return "Pop";
    }
}

// Internal function to generate Chorus/Toast prompts
const generateChorusPrompt = (req: SongRequest): string => {
  const category = req.chorusCategory || 'Toast';
  const type = req.chorusType || 'Success';
  const vibe = req.chorusVibe || 'Folk';
  const voice = req.chorusVoice || 'Choir';
  const presetStruct = req.chorusStructurePreset || 'Standard';
  const persona = req.chorusPersona || 'None'; 
  const sfx = req.chorusSFX || 'None'; 
  const gimmick = req.chorusGimmick || 'None'; // NEW: Earworm Engine
  const company = req.companyName || 'Наша Команда';
  const context = req.topic || ''; 
  const artistRef = req.soundAlike || ''; 
  const trackRef = req.referenceTrack || ''; 
  const userBpm = req.bpm || 120;
  
  // New Contrast Logic
  const useContrast = req.enableContrast || false;
  const contrastVibe = req.contrastVibe || 'Club';

  // 1. STYLE CONSTRUCTION
  let styleTags = "";
  
  // If Artist Reference is provided, it OVERRIDES the default Vibe mapping or enhances it
  if (artistRef) {
     styleTags = `Style of ${artistRef}`;
     if (trackRef) styleTags += `, influenced by song "${trackRef}"`;
     styleTags += `, ${vibe} elements, Catchy Hook, High Production Value`;
  } else {
     // Default Vibe Mapping if no artist provided
     styleTags = getVibeTags(vibe);
  }

  // 1.1 Contrast Style Injection (Style String Level)
  let contrastStyleTags = "";
  if (useContrast) {
      contrastStyleTags = getVibeTags(contrastVibe);
      // We append a hint to the style string, but the real power is in the structure tags
      styleTags += `, Starts ${vibe} then Switches to ${contrastVibe}`; 
  }

  // 2. VOICE MAPPING (CYBER-VOCAL ENGINE IMPLEMENTATION)
  let voiceTags = "";
  let negativeAdditions = "";

  switch (voice) {
     case 'Male': voiceTags = "Male Vocals"; break;
     case 'Female': voiceTags = "Female Vocals"; break;
     case 'Choir': voiceTags = "Group Vocals, Gang Vocals, Choir, Crowd Shouting"; break;
     case 'Duet': voiceTags = "Male and Female Duet"; break;
     case 'Robot': 
         // Cyber-Vocal Engine: Aggressive Tagging - SANITIZED
         voiceTags = "Heavy Vocoder, Talkbox, Minimal Electronic, Machine Pop, Dusseldorf Sound, Cybernetic Voice, Glitch Vocals, Synthesized Speech, No Emotion"; 
         negativeAdditions = ", Natural vocals, Human voice, Emotional delivery, Breath, Acoustic, Organic, Soulful";
         break;
     case 'Children': voiceTags = "Children Choir, Kids Vocals"; break;
  }

  // 2.1 PERSONA INFLUENCE
  if (persona !== 'None') {
     switch (persona) {
        case 'Tamada': voiceTags += ", Soulful Baritone, Vibrato, Heartfelt, Emotional Delivery"; break;
        case 'HypeMC': voiceTags += ", Aggressive Flow, Shouting, Hype Ad-libs, Fast Paced"; break;
        case 'Trailer': voiceTags += ", Deep Bass Voice, Cinematic Narration, Serious Tone, Movie Trailer Style"; break;
        case 'Opera': voiceTags += ", Operatic Soprano, Dramatic, High Notes, Theatrical"; break;
        case 'Robot': 
            if (voice !== 'Robot') { // Don't duplicate if voice is already Robot
                voiceTags += ", Glitchy, Monotone, Sci-Fi, Mechanical"; 
            }
            break;
        case 'Karaoke': voiceTags += ", Raw, Imperfect, Sing-along style, Enthusiastic, Drunk"; break;
     }
  }

  // 3. STRUCTURE CONSTRUCTION based on Preset
  let structureString = "";
  let introDetails = "Glasses Clinking / Cork Pop"; // Default fallback for Toast
  if (category === 'Hook') introDetails = "Short catchphrase / Sound FX"; // Default for Hook
  
  // 3.1 SFX LOGIC - Override intro details
  if (sfx !== 'None') {
     switch (sfx) {
        case 'GlassClink': introDetails = "Sound of Glasses Clinking / Cheers"; break;
        case 'DrumRoll': introDetails = "Drum Roll / Snare Roll"; break;
        case 'AirHorn': introDetails = "Air Horn FX / Siren"; break;
        case 'Scratch': introDetails = "Vinyl Scratch / DJ Spin"; break;
        case 'MicFeedback': introDetails = "Microphone Feedback Squeal"; break;
        case 'CrowdLaugh': introDetails = "Crowd Laughter / Sitcom Laugh Track"; break;
     }
  } else {
     // Smart defaults if no specific SFX selected
     if (type === 'Dance' || vibe === 'Phonk' || vibe === 'Club' || category === 'Hook') introDetails = "DJ Countdown / Build Up";
     if (artistRef) introDetails = `Intro in style of ${artistRef}`;
  }

  // 3.2 CONTRAST & GIMMICK INJECTION into Structure Tags
  // Prepare gimmick tag first
  let gimmickTag = "";
  let lyricsInstructionExtension = "";

  if (gimmick !== 'None') {
      switch (gimmick) {
          case 'StadiumChant': 
              gimmickTag = "\n[Crowd Chant: HEY! HO! HEY! HO!]";
              break;
          case 'Whistling': 
              gimmickTag = "\n[Instrumental Hook: Catchy Whistling Melody]";
              break;
          case 'LaLaLa': 
              lyricsInstructionExtension += "- Include a 'La-La-La' or 'Na-Na-Na' sing-along section in lyrics.";
              break;
          case 'Stutter': 
              lyricsInstructionExtension += "- Use STUTTERING effect on the first words of main lines (e.g. 'H-H-Happy', 'L-L-Let's go').";
              break;
          case 'Spelling': 
              lyricsInstructionExtension += `- Spell out the Company Name "${company}" or a keyword rhythmically (e.g. 'T-E-A-M').`;
              break;
          case 'VocalChops': 
              gimmickTag = "\n[Drop: Vocal Chops Melody]";
              break;
      }
  }

  // Cyber-Vocal Engine: Structure Injection for Chorus
  let chorusBlockHeader = `[Chorus: ${voiceTags}]`;
  if (voice === 'Robot') {
      chorusBlockHeader = `[Chorus: Robotic Vocoder Flow, Mechanical]`;
  }

  const chorusTag = useContrast 
      ? `[Chorus: ${contrastStyleTags}, ${voiceTags}, High Energy]` 
      : `${chorusBlockHeader} (The main hook/refrain)`;
      
  const dropTag = useContrast
      ? `[Drop: ${contrastStyleTags}, HEAVY BASS, EXPLOSIVE]` 
      : `[Drop: High Energy Instrumental]`;

  switch (presetStruct) {
     case 'Standard':
        structureString = `
[Intro: ${introDetails}]
${chorusTag}${gimmickTag}
[Outro: Cheering / Applause]
`;
        break;
     case 'HypeDrop':
        structureString = `
[Intro: ${introDetails} -> Build Up] (Rising tension)
${dropTag}${gimmick === 'VocalChops' ? gimmickTag : ''}
${chorusTag}${gimmick !== 'VocalChops' ? gimmickTag : ''}
[Outro: Fade Out]
`;
        break;
     case 'ShortHook':
        structureString = `
[Hook: ${voiceTags}${useContrast ? `, ${contrastStyleTags}` : ''}] (Immediate catchy refrain, 15 seconds)
${gimmickTag}
`;
        break;
  }

  // 4. CONTEXT & LYRICS INSTRUCTION
  let typeContext = "";
  
  // 4.1 TOAST TYPES
  if (category === 'Toast') {
      switch(type) {
        case 'Birthday': typeContext = "Birthday Celebration, Happy, Wishing health and wealth."; break;
        case 'Success': typeContext = "Celebrating a big deal or success, We are the champions."; break;
        case 'NewYear': typeContext = "New Year celebration, Holiday spirit, Future hopes."; break;
        case 'Farewell': typeContext = "Farewell party, Good luck, We will miss you, Sentimental but happy."; break;
        case 'Casual': typeContext = "Friday night, Relaxation, Friendship, Bonding."; break;
        case 'DrinkUp': typeContext = "Universal drinking song, 'Bottoms up', 'Let's drink', High energy, Party starter, Toast."; break;
        case 'Dance': typeContext = "Instant dance floor filler, 'Everybody dance', Drop the beat, High Energy, Movement."; break;
        case 'Respect': typeContext = "Showing respect to a person, 'You are the best', Applause, Appreciation, Tribute."; break;
        case 'Funny': typeContext = "Comedic, Irony, Fun, 'What a night', Joke punchline, Cheerful."; break;
        case 'Love': typeContext = "Romantic, Love declaration, Wedding toast, Sweet, Emotional."; break;
        case 'Money': typeContext = "Rich life, Cash, Success, Flexing, Luxury."; break;
      }
  } 
  // 4.2 HOOK TYPES (New Category)
  else {
      switch(type) {
        case 'TikTok': typeContext = "Viral TikTok Trend, Meme-worthy, Extremely Catchy, Short and Repetitive."; break;
        case 'RapHook': typeContext = "Melodic Rap Hook (like Travis Scott/Drake), Autotune, Vibey, Flexing."; break;
        case 'Phonk': typeContext = "Drift Phonk, Cowbell, Aggressive Gym Music, 'Sigma Male' Grindset vibe."; break;
        case 'Sad': typeContext = "Heartbreak, Sad Piano, Rain, Emotional Hook, Crying voice, relatable pain."; break;
        case 'RadioID': typeContext = "Radio Station ID, Podcast Intro, 'You are listening to...', Brand recognition."; break;
        case 'Stadium': typeContext = "Stadium Chant, Football anthem, 'Ole Ole', Crowd shouting, Unity."; break;
        case 'Ballad': typeContext = "Power Ballad Chorus, Emotional high note, Epic love song part."; break;
      }
  }

  const artistInstruction = artistRef 
     ? `CRITICAL: The music MUST sound like ${artistRef}. Imitate their typical rhythm, instrumentation and energy.` 
     : "";

  const personaInstruction = persona !== 'None'
     ? `VOCAL CHARACTER: Act as a "${persona}". Use the vocal characteristics defined in tags (${voiceTags}).`
     : "";
     
  const contrastInstruction = useContrast
     ? `VIRAL CONTRAST ENABLED: Start the song with ${vibe} vibe, but SUDDENLY switch to ${contrastVibe} at the Chorus/Drop. Make the transition abrupt and funny or powerful.`
     : "";

  const taskDescription = category === 'Toast' 
      ? "Corporate TOAST CHORUS or UNIVERSAL BANGER" 
      : "Viral MUSIC HOOK or TIKTOK SNIPPET";

  return `
    TASK: Generate a ${taskDescription} for Suno v5.
    
    CONTEXT:
    Category: ${category}
    Type/Occasion: ${typeContext}
    Subject/Team: "${company}"
    Vibe: ${vibe}
    Reference Artist: "${artistRef}" (If provided, strictly follow this style)
    Reference Track: "${trackRef}"
    Additional Context: ${context}
    
    1. Generate 'style' (string). Use tags: ${styleTags}, ${voiceTags}, Short, Catchy, High Fidelity, BPM: ${userBpm}.
    2. Generate 'negativePrompt' (string). Exclude: Long intros, sad (unless requested), slow, mumbling${negativeAdditions}.
    3. Generate 'lyrics' (string).
       - Language: Russian.
       - This is a SHORT chorus (4-8 lines max).
       - Simple, rhyming, rhythmic lyrics. Focus on "Hookiness" and "Repeatability".
       - MUST include the Name "${company}" if provided.
       - Use "ё" correctly.
       - MUST follow the structure below exactly.
       - CRITICAL FORMATTING: You MUST insert a '\\n' character at the end of EVERY SINGLE LINE. Do not write verses as a single long sentence. Each structure tag MUST be on its own line.
       - ${artistInstruction}
       - ${personaInstruction}
       - ${contrastInstruction}
       - ${lyricsInstructionExtension}
    
    MANDATORY STRUCTURE:
    ${structureString}
    
    Return JSON.
  `;
}

const generateUserPrompt = (req: SongRequest, researchContext?: string): string => {
  // --- JINGLE MODE BRANCH ---
  if (req.mode === 'Jingle') {
    return generateJinglePrompt(req);
  }

  // --- CHORUS MODE BRANCH ---
  if (req.mode === 'Chorus') {
    return generateChorusPrompt(req);
  }

  // --- SONG MODE (Existing Logic with Cyber-Vocal Engine) ---
  
  // 1. Detect Robotic Intent (Cyber-Vocal Engine)
  const isRobotic = req.structure.some(s => s.voice === 'Robot') || req.vocalTags.includes('Robot');

  let forcedStyleTags = "";
  const catalogArtist = ARTIST_CATALOG.find(a => a.name === req.soundAlike);
  if (catalogArtist) {
    forcedStyleTags += `, ${catalogArtist.genres}`;
  }
  
  let genreString = req.primaryGenre === 'Custom' ? req.customGenre : req.primaryGenre;
  if (req.secondaryGenre && req.genreMixRatio > 0 && req.primaryGenre !== 'Custom') {
    genreString = `Hybrid of ${genreString} (dominant, ${100 - req.genreMixRatio}%) and ${req.secondaryGenre} (${req.genreMixRatio}% influence)`;
  }
  if (forcedStyleTags) {
    genreString += ` ${forcedStyleTags}`;
  }

  let moodString = req.moodStart;
  if (req.moodStart === 'Auto' && req.moodEnd === 'Auto') {
    moodString = 'Auto (Infer best mood from genre and topic)';
  } else if (req.moodStart !== req.moodEnd) {
    moodString = `Evolving from ${req.moodStart} to ${req.moodEnd}`;
  }

  const keyString = req.musicalKey ? `${req.musicalKey} ${req.musicalScale || ''}` : '';
  const timeSigString = req.timeSignature ? `${req.timeSignature} Time Signature` : '';
  
  const fidelityTag = req.fidelity && req.fidelity !== 'По умолчанию' ? `, ${req.fidelity} quality` : '';
  const reverbTag = req.reverb && req.reverb !== 'По умолчанию' ? `, ${req.reverb} reverb` : '';
  const soundStageTag = req.soundStage && req.soundStage !== 'По умолчанию' ? `, ${req.soundStage}` : '';
  const techTag = req.productionTechnique && req.productionTechnique !== 'По умолчанию' ? `, ${req.productionTechnique}` : '';
  
  let audioTags = `${fidelityTag}${reverbTag}${soundStageTag}${techTag}`;
  let negativePromptInjection = req.excludeTags || '';

  // 2. Cyber-Vocal Style Injection
  if (isRobotic) {
      // SANITIZED: Removed "Kraftwerk Style"
      audioTags += ", Heavy Vocoder, Talkbox, Minimal Electronic, Machine Pop, Dusseldorf Sound, Cybernetic Voice, Glitch Vocals, Synthesized Speech, No Emotion";
      negativePromptInjection += ", Natural vocals, Human voice, Emotional delivery, Breath, Acoustic, Organic, Soulful";
  }

  const structureString = req.structure.map((s, index) => {
    let blockContent: string = s.type;
    
    if (s.type === 'Atmosphere' && s.details) {
      // Atmosphere tags are usually just the detail name, e.g., [Rain] or [City Ambience]
      return `[${s.details}]`; 
    }
    
    if (s.type === 'Solo' && s.details) {
      blockContent = `${s.details} Solo`;
    } else if (s.details && s.type !== 'Atmosphere') {
      // For other blocks (like Intro with details 'Bass Riff'), format as [Intro: Bass Riff]
      blockContent = `${s.type}: ${s.details}`;
    }
    
    let voiceTag = (s.voice !== 'Default') ? `: ${s.voice}` : '';
    
    // 3. Cyber-Vocal Structure Injection
    if (s.voice === 'Robot') {
        voiceTag = ": Robotic Vocoder Flow";
    }

    let energyTag = "";
    if (s.energy === 'High') energyTag = " (High Energy)";
    if (s.energy === 'Low') energyTag = " (Soft)";

    // Clean up double colons if they happen
    let combined = `[${blockContent}${energyTag}${voiceTag}]`;
    combined = combined.replace('::', ':');
    return combined;
  }).join('\n');

  let lyricsInstruction = "";
  if (req.language === 'Instrumental') {
    lyricsInstruction = "Instrumental track. Return ONLY the structure tags in 'lyrics' field.";
  } else {
    let flowInstruction = `Pacing (Density): ${req.pacing === 'Auto' ? 'Auto (Infer from genre)' : req.pacing}. Rhyme Scheme: ${req.rhymeScheme}.`;
    if (req.strictRhythm) {
      flowInstruction += ` STRICT RHYTHM MODE: Ensure strictly consistent syllable counts between lines in Verses.`;
    }

    const russianYoRule = req.language === 'Русский' 
      ? `\n    - ВАЖНО: СТРОГО ИСПОЛЬЗУЙ букву "ё" там, где она должна быть (например: "ещё", "всё", "тёмный", "лёд").` 
      : "";

    if (req.lyricsMode === 'Generate') {
      lyricsInstruction = `Write lyrics in ${req.language}. Topic: ${req.topic}. ${flowInstruction}${russianYoRule}`;
    } else if (req.lyricsMode === 'Rewrite') {
      lyricsInstruction = `Rewrite mode. Format and improve the user's draft lyrics to fit the structure. Draft: "${req.ownLyrics || ''}". ${flowInstruction}${russianYoRule}`;
    } else if (req.lyricsMode === 'Bilingual') {
      lyricsInstruction = `Bilingual mode. Alternate between ${req.language} and ${req.secondLanguage || 'English'}. Topic: ${req.topic}. ${flowInstruction}${russianYoRule}`;
    } else if (req.lyricsMode === 'Extend') {
      lyricsInstruction = `Extend mode. Context (last lines): "${req.extensionContext || ''}". Maintain rhyme/flow.${russianYoRule}`;
    }
  }

  return `
    TASK:
    1. Generate 'style' (string, english). Genre: ${genreString}. Mood: ${moodString}. BPM: ${req.bpm}. ${timeSigString}. Key: ${keyString}. Texture Tags: ${audioTags}.
    2. Generate 'negativePrompt' (string, english). Convert user exclusion "${negativePromptInjection}" to negative tags.
    3. Generate 'lyrics'. ${lyricsInstruction}
    
    IMPORTANT FOR 'lyrics':
    - You must output the song lyrics formatted for Suno AI.
    - CRITICAL FORMATTING: You MUST insert a '\\n' character at the end of EVERY SINGLE LINE of the lyrics. Do not write verses as a single long sentence.
    - Each structure tag MUST be on its own line. Add an empty line (double '\\n\\n') before each structure tag for readability.
    - YOU MUST INCLUDE THE EXACT STRUCTURE TAGS LISTED BELOW. 
    - Do not skip [Intro], [Outro], [Solo], or [Atmosphere] tags.
    - If a tag is [Rainstorm], put [Rainstorm] in the lyrics.
    - If a tag is [Saxophone Solo], put [Saxophone Solo] in the lyrics.
    
    MANDATORY STRUCTURE SEQUENCE:
    ${structureString}
    
    Return JSON.
  `;
};

// ... (Rest of the file with generateSong, analyzeTrackReference, etc. remains unchanged) ...
export const addAccentsToLyrics = async (lyrics: string, mode: 'acute' | 'capital'): Promise<string> => {
  if (!process.env.API_KEY) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const instruction = mode === 'acute' 
    ? "Расставь ударения в русском тексте, используя символ акута (́) после ударной гласной (например: за́мок, замо́к). Не меняй теги структуры (например, [Verse]). Верни только измененный текст без маркдауна и лишних комментариев."
    : "Расставь ударения в русском тексте, делая ударную гласную ЗАГЛАВНОЙ, а остальные буквы в слове строчными (например: зАмок, замОк). Не меняй теги структуры (например, [Verse]). Верни только измененный текст без маркдауна и лишних комментариев.";

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: `Текст песни:\n\n${lyrics}`,
    config: {
      systemInstruction: instruction,
      temperature: 0.1,
    }
  });

  if (response.text) {
    return cleanJson(response.text);
  }
  throw new Error("Failed to generate accents");
};

export const generateSong = async (req: SongRequest): Promise<SongResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = generateUserPrompt(req);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: generateSystemInstruction(),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            style: { type: Type.STRING },
            negativePrompt: { type: Type.STRING },
            lyrics: { type: Type.STRING }
          },
          required: ["title", "style", "lyrics", "negativePrompt"]
        }
      }
    });
    if (response.text) {
      const cleanText = cleanJson(response.text);
      const parsed = JSON.parse(cleanText);
      return {
        ...parsed,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        request: req
      };
    } else {
      throw new Error("Empty response from AI");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generateCoverArtPrompt = async (song: SongResponse): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Generate a high-quality artistic image prompt for a song cover. Song: "${song.title}". Style: ${song.style}. Output ONLY the prompt string.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
    });
    return response.text || "Abstract art";
  } catch (error) {
    return "Abstract digital art";
  }
};

export const analyzeTrackReference = async (artist: string, track: string): Promise<TrackAnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Analyze the song "${track}" by "${artist}" in detail. Return JSON with structure, bpm, key, scale, mood, genre, sonicFingerprint (production tags).`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
         responseSchema: {
          type: Type.OBJECT,
          properties: {
             structure: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    voice: { type: Type.STRING },
                    details: { type: Type.STRING },
                  },
                  required: ["type"]
                }
             },
             bpm: { type: Type.INTEGER },
             key: { type: Type.STRING },
             scale: { type: Type.STRING },
             mood: { type: Type.STRING },
             genre: { type: Type.STRING },
             sonicFingerprint: { type: Type.STRING }
          },
          required: ["structure", "bpm", "genre", "mood", "sonicFingerprint"]
        }
      }
    });
    if (response.text) {
      const cleanText = cleanJson(response.text);
      const raw = JSON.parse(cleanText);
      return {
        structure: raw.structure.map((item: any) => ({
          id: crypto.randomUUID(),
          type: item.type,
          voice: item.voice || 'Default',
          details: item.details || ''
        })),
        bpm: raw.bpm || 120,
        key: raw.key as MusicalKey,
        scale: raw.scale as MusicalScale,
        mood: raw.mood as Mood,
        genre: raw.genre as Genre,
        sonicFingerprint: raw.sonicFingerprint
      };
    } else {
      throw new Error("Could not analyze structure");
    }
  } catch (error) {
    console.error("Structure Analysis Error:", error);
    throw error;
  }
};

export const analyzeAndFixRequest = async (req: SongRequest): Promise<PromptAnalysisResult> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // TRUNCATE to prevent "Unterminated string in JSON" errors from large lyric blocks
  const sanitizedReq = {
    ...req,
    ownLyrics: req.ownLyrics ? req.ownLyrics.slice(0, 1000) : '',
    extensionContext: req.extensionContext ? req.extensionContext.slice(0, 1000) : ''
  };

  const prompt = `
     You are the "Suno v5 Prompt Doctor".
     TASK: Analyze & Fix this song request for Suno AI generation.
     
     INPUT: ${JSON.stringify(sanitizedReq)}
     
     RULES:
     1. RETURN JSON: { issues: string[], explanation: string (in Russian), fixedRequest: object }.
     2. CHECK GENRE & BPM: Ensure BPM matches the genre (e.g., DnB ~170, House ~128).
     3. STYLE UPGRADE: Always switch 'primaryGenre' to 'Custom' and write a rich 'customGenre' string describing the sound.
     4. STRUCTURE: Keep the block count same. Do NOT shorten.
     5. MOOD: Do NOT default to Christmas/Holiday unless topic demands it. Match mood to genre.
     6. GENRE POLICE (CRITICAL): 
        - IF Genre is Hip-Hop, Rap, Trap, Drill, R&B (and NOT Rap Rock):
        - SCAN 'structure' for 'Electric Guitar', 'Heavy Metal Guitar'.
        - REPLACE them with 'Synthesizer', 'Piano', 'Bass', or 'Samples'.
        - REASON: "Removed electric guitar from Hip-Hop arrangement".
     7. RUSSIAN LANGUAGE: If language is Russian, ensure explanation mentions proper use of 'ё'.
   `;
  try {
     const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview', // User specifically requested Pro
      contents: prompt,
      config: {
        responseMimeType: "application/json",
         responseSchema: {
           type: Type.OBJECT,
           properties: {
             issues: { type: Type.ARRAY, items: { type: Type.STRING } },
             explanation: { type: Type.STRING },
             fixedRequest: { 
                type: Type.OBJECT,
                properties: {
                  bpm: { type: Type.INTEGER },
                  primaryGenre: { type: Type.STRING },
                  secondaryGenre: { type: Type.STRING, nullable: true },
                  customGenre: { type: Type.STRING },
                  genreMixRatio: { type: Type.INTEGER },
                  moodStart: { type: Type.STRING },
                  moodEnd: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  structure: { 
                      type: Type.ARRAY, 
                      items: { 
                          type: Type.OBJECT,
                          properties: {
                             id: { type: Type.STRING },
                             type: { type: Type.STRING },
                             voice: { type: Type.STRING },
                             energy: { type: Type.STRING },
                             details: { type: Type.STRING }
                          }
                      } 
                  }
                }
             }
           },
           required: ["issues", "explanation", "fixedRequest"]
         }
      }
     });
     if (response.text) {
       const cleanText = cleanJson(response.text);
       const parsed = JSON.parse(cleanText);
       
       // Explicitly restore topic if AI accidentally changed it, though prompt forbids it
       const finalFixedRequest = { ...req, ...parsed.fixedRequest, topic: req.topic };

       return {
         issues: parsed.issues,
         explanation: parsed.explanation,
         fixedRequest: finalFixedRequest
       };
     } else {
      throw new Error("Empty response from Doctor");
     }
  } catch (error) {
    console.error("Doctor Error:", error);
    throw error;
  }
}

// FIX: Added durationPreference parameter to match the call from InputForm.tsx
export const generateAlbumPlan = async (topic: string, baseGenre: string, artistStyle: string, durationPreference: string): Promise<AlbumPlan> => {
   if (!process.env.API_KEY) throw new Error("API Key is missing");
   const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
   const prompt = `Create a 5-track concept album plan based on Topic: "${topic}", Genre: "${baseGenre}", and Artist Style: "${artistStyle}". 
   Duration Preference: ${durationPreference}. For each track, provide a title, role, mood, bpm, storyBeat, pacing, timeSignature, and a structureHint array.
   The structureHint array must contain objects with 'type' (e.g., 'Intro', 'Verse', 'Chorus', 'Solo', 'Outro'), 'voice' (e.g., 'Default', 'Male', 'Female'), 'energy' ('Low', 'Mid', 'High'), and 'details' (string).
   If durationPreference is 'Standard', generate 6-8 blocks per track. If 'Extended', 10-12 blocks. If 'Epic', 14-16 blocks.
   Return JSON.`;
   const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
           type: Type.OBJECT,
           properties: {
             title: { type: Type.STRING },
             concept: { type: Type.STRING },
             styleDNA: { type: Type.STRING },
             tracks: {
               type: Type.ARRAY,
               items: {
                 type: Type.OBJECT,
                 properties: {
                   title: { type: Type.STRING },
                   role: { type: Type.STRING },
                   mood: { type: Type.STRING },
                   bpm: { type: Type.INTEGER },
                   storyBeat: { type: Type.STRING },
                   pacing: { type: Type.STRING },
                   timeSignature: { type: Type.STRING },
                   structureHint: {
                     type: Type.ARRAY,
                     items: {
                       type: Type.OBJECT,
                       properties: {
                         type: { type: Type.STRING },
                         voice: { type: Type.STRING },
                         energy: { type: Type.STRING },
                         details: { type: Type.STRING }
                       },
                       required: ["type", "voice", "energy"]
                     }
                   }
                 },
                 required: ["title", "bpm", "storyBeat", "mood", "structureHint", "pacing", "timeSignature"]
               }
             }
           },
           required: ["title", "tracks", "styleDNA"]
        }
      }
   });
   if (response.text) {
     const cleanText = cleanJson(response.text);
     const raw = JSON.parse(cleanText);
     return {
        ...raw,
        tracks: raw.tracks.map((t: any) => ({ 
          ...t, 
          id: crypto.randomUUID(),
          structureHint: t.structureHint || [] 
        }))
     };
   }
   throw new Error("Failed to generate album plan");
};

export const generateAutoSlogan = async (topic: string, language: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Create a catchy, short, rhyming slogan (3-6 words) for a radio show or brand based on this topic: "${topic}". Language: ${language}. Return ONLY the slogan text.`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text?.trim() || "Best Show Ever!";
  } catch (error) {
    return "Your Number One Station";
  }
};