
import { ArtistDef } from '../../types';

export const SOUNDTRACK_ARTISTS: ArtistDef[] = [
  // --- LEGENDARY COMPOSERS ---
  { name: 'Hans Zimmer', country: 'Германия', genres: 'Cinematic, Epic, Orchestral, Electronic Hybrid, Braaam, Interstellar', category: 'Classic/Orchestral' },
  { name: 'John Williams', country: 'США', genres: 'Cinematic, Orchestral, Leitmotif, Adventure, Star Wars, Harry Potter', category: 'Classic/Orchestral' },
  { name: 'Ennio Morricone', country: 'Италия', genres: 'Spaghetti Western, Cinematic, Whistle, Harmonica, Emotional', category: 'Classic/Orchestral' },
  { name: 'Howard Shore', country: 'Канада', genres: 'Cinematic, Fantasy, Orchestral, Dark, Lord of the Rings', category: 'Classic/Orchestral' },
  { name: 'Ramin Djawadi', country: 'Германия', genres: 'Cinematic, Epic, Cello, Orchestral, Game of Thrones, Westworld', category: 'Classic/Orchestral' },
  { name: 'Danny Elfman', country: 'США', genres: 'Cinematic, Gothic, Whimsical, Dark Fantasy, Tim Burton Style', category: 'Classic/Orchestral' },
  { name: 'Alan Silvestri', country: 'США', genres: 'Cinematic, Adventure, Orchestral, Avengers, Back to the Future', category: 'Classic/Orchestral' },
  { name: 'James Horner', country: 'США', genres: 'Cinematic, Choral, Celtic influence, Titanic, Avatar', category: 'Classic/Orchestral' },
  { name: 'Vangelis', country: 'Греция', genres: 'Cinematic, Synth, Electronic, Atmospheric, Blade Runner', category: 'Classic/Orchestral' },
  { name: 'Ludwig Göransson', country: 'Швеция', genres: 'Cinematic, Hip-Hop Fusion, Tribal, Tenet, Oppenheimer', category: 'Classic/Orchestral' },
  { name: 'Trent Reznor & Atticus Ross', country: 'США', genres: 'Cinematic, Ambient, Industrial, Electronic, Social Network', category: 'Classic/Orchestral' },
  { name: 'Junkie XL (Tom Holkenborg)', country: 'Нидерланды', genres: 'Cinematic, Action, Drum Heavy, Electronic Hybrid, Mad Max', category: 'Classic/Orchestral' },
  { name: 'Hildur Guðnadóttir', country: 'Исландия', genres: 'Cinematic, Drone, Cello, Dark, Joker, Chernobyl', category: 'Classic/Orchestral' },
  { name: 'Bear McCreary', country: 'США', genres: 'Cinematic, Folk Instruments, Hurdy Gurdy, God of War, Battlestar Galactica', category: 'Classic/Orchestral' },
  { name: 'Clint Mansell', country: 'Великобритания', genres: 'Cinematic, Minimalist, Requiem for a Dream, Emotional', category: 'Classic/Orchestral' },
  { name: 'Yann Tiersen', country: 'Франция', genres: 'Cinematic, Accordion, Piano, Waltz, Amelie', category: 'Classic/Orchestral' },
  { name: 'Joe Hisaishi', country: 'Япония', genres: 'Cinematic, Orchestral, Piano, Whimsical, Ghibli, Emotional', category: 'Classic/Orchestral' },
  { name: 'Ryuichi Sakamoto', country: 'Япония', genres: 'Cinematic, Electronic, Piano, Ambient, Experimental', category: 'Classic/Orchestral' },

  // --- TRAILER MUSIC / EPIC ---
  { name: 'Two Steps From Hell', country: 'США', genres: 'Epic, Trailer Music, Orchestral, Choral, Action, Heroic', category: 'Classic/Orchestral' },
  { name: 'Thomas Bergersen', country: 'Норвегия', genres: 'Epic, Orchestral, Fantasy, Adventure, Powerful', category: 'Classic/Orchestral' },
  { name: 'Audiomachine', country: 'США', genres: 'Epic, Trailer Music, Hybrid, Action', category: 'Classic/Orchestral' },
  { name: 'Immediate Music', country: 'США', genres: 'Epic, Trailer Music, Choral, Gothic', category: 'Classic/Orchestral' },
  { name: 'Really Slow Motion', country: 'Великобритания', genres: 'Epic, Dark, Hybrid, Sound Design', category: 'Classic/Orchestral' },
  { name: 'Ivan Torrent', country: 'Испания', genres: 'Epic, Electronic Hybrid, Vocal, Melodic', category: 'Classic/Orchestral' },
  { name: 'Kevin MacLeod', country: 'США', genres: 'Royalty Free Style, Polka, Suspense, Bright, Background', category: 'Classic/Orchestral' },

  // --- VIDEO GAME LEGENDS ---
  { name: 'Nobuo Uematsu', country: 'Япония', genres: 'Video Game, Orchestral, Rock Fusion, Progressive, Final Fantasy', category: 'Classic/Orchestral' },
  { name: 'Koji Kondo', country: 'Япония', genres: 'Video Game, Playful, Catchy, Mario, Zelda', category: 'Classic/Orchestral' },
  { name: 'Jeremy Soule', country: 'США', genres: 'Video Game, Ambient, Orchestral, Fantasy, Skyrim, Elder Scrolls', category: 'Classic/Orchestral' },
  { name: 'Mick Gordon', country: 'Австралия', genres: 'Video Game, Djent, Industrial Metal, Synth, Doom', category: 'Rock/Metal' },
  { name: 'Yasunori Mitsuda', country: 'Япония', genres: 'Video Game, Celtic, Folk, Jazz Fusion, Chrono Trigger', category: 'Classic/Orchestral' },
  { name: 'Akira Yamaoka', country: 'Япония', genres: 'Video Game, Industrial, Trip-Hop, Ambient, Horror, Silent Hill', category: 'Electronic' },
  { name: 'Toby Fox', country: 'США', genres: 'Video Game, Chiptune, Leitmotif, Undertale, Megalovania', category: 'Electronic' },
  { name: 'C418', country: 'Германия', genres: 'Video Game, Ambient, Minimalist, Piano, Minecraft', category: 'Electronic' },
  { name: 'Darren Korb', country: 'США', genres: 'Video Game, Trip-Hop, Acoustic Western, Hades, Bastion', category: 'Indie/Alt' },
  { name: 'Christopher Tin', country: 'США', genres: 'Video Game, Choral, World Music, Civilization, Baba Yetu', category: 'Classic/Orchestral' },
  { name: 'Jesper Kyd', country: 'Дания', genres: 'Video Game, Electronic, Orchestral, Assassin\'s Creed', category: 'Classic/Orchestral' },
  { name: 'Gustavo Santaolalla', country: 'Аргентина', genres: 'Video Game, Acoustic Guitar, Charango, Minimalist, The Last of Us', category: 'Folk/Ethnic' },
  { name: 'Shoji Meguro', country: 'Япония', genres: 'Video Game, Acid Jazz, Rock, Pop, Persona', category: 'Jazz/Soul' },
  { name: 'Yoko Shimomura', country: 'Япония', genres: 'Video Game, Classical, Piano, Kingdom Hearts, Street Fighter', category: 'Classic/Orchestral' },
  { name: 'Motoi Sakuraba', country: 'Япония', genres: 'Video Game, Prog Rock, Symphonic, Dark Souls', category: 'Rock/Metal' },
  { name: 'Frank Klepacki', country: 'США', genres: 'Video Game, Industrial Rock, Funk, Command & Conquer', category: 'Rock/Metal' },

  // --- ANIME OST MASTERS ---
  { name: 'Hiroyuki Sawano', country: 'Япония', genres: 'Anime OST, Epic, Hybrid Rock, Orchestral, German Lyrics, Attack on Titan', category: 'Rock/Metal' },
  { name: 'Yoko Kanno', country: 'Япония', genres: 'Anime OST, Jazz, Blues, Funk, Cowboy Bebop', category: 'Jazz/Soul' },
  { name: 'Yuki Kajiura', country: 'Япония', genres: 'Anime OST, Gothic, Choral, Opera Fusion, Sword Art Online', category: 'Classic/Orchestral' },
  { name: 'Shiro Sagisu', country: 'Япония', genres: 'Anime OST, Choral, Orchestral, Evangelion, Bleach', category: 'Classic/Orchestral' },
  { name: 'Kenji Kawai', country: 'Япония', genres: 'Anime OST, Ambient, Folk, Choral, Ghost in the Shell', category: 'Electronic' },
  { name: 'Radwimps', country: 'Япония', genres: 'Anime OST, Indie Rock, Pop Rock, Your Name', category: 'Rock/Metal' },
  { name: 'Kensuke Ushio', country: 'Япония', genres: 'Anime OST, Electronic, Glitch, Piano, Chainsaw Man', category: 'Electronic' },
  { name: 'Evan Call', country: 'США', genres: 'Anime OST, Orchestral, Celtic, Violet Evergarden', category: 'Classic/Orchestral' },
  { name: 'Susumu Hirasawa', country: 'Япония', genres: 'Anime OST, Electronic, Experimental, Berserk', category: 'Electronic' },
];
