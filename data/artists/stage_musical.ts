
import { ArtistDef } from '../../types';

export const STAGE_MUSICAL_ARTISTS: ArtistDef[] = [
  // --- BROADWAY / WEST END ICONS ---
  { name: 'Lin-Manuel Miranda', country: 'США', genres: 'Musical, Hip-Hop Fusion, Fast Flow, Storytelling, Hamilton', category: 'Pop' },
  { name: 'Andrew Lloyd Webber', country: 'Великобритания', genres: 'Musical, Orchestral, Rock Opera, Phantom of the Opera, Cats', category: 'Classic/Orchestral' },
  { name: 'Stephen Sondheim', country: 'США', genres: 'Musical, Complex Lyrics, Dissonance, Dark Humor, Sweeney Todd', category: 'Classic/Orchestral' },
  { name: 'Idina Menzel', country: 'США', genres: 'Musical, Power Ballad, Belting, Wicked, Frozen, High Notes', category: 'Pop' },
  { name: 'Hugh Jackman', country: 'Австралия', genres: 'Musical, Showman, Baritone, Powerful, The Greatest Showman', category: 'Pop' },
  { name: 'Liza Minnelli', country: 'США', genres: 'Cabaret, Jazz Pop, Theatrical, Vibrato, Fosse Style', category: 'Jazz/Soul' },
  { name: 'Barbra Streisand', country: 'США', genres: 'Traditional Pop, Broadway, Show Tunes, Perfect Control, Diva', category: 'Pop' },
  { name: 'Julie Andrews', country: 'Великобритания', genres: 'Musical, Soprano, Classical, Sound of Music, Mary Poppins', category: 'Classic/Orchestral' },
  { name: 'Patti LuPone', country: 'США', genres: 'Musical, Belting, Dramatic, Evita, Gypsy, Distinct Diction', category: 'Pop' },
  { name: 'Bernadette Peters', country: 'США', genres: 'Musical, Unique Voice, Sondheim, Emotional, Vibrato', category: 'Pop' },
  { name: 'Audra McDonald', country: 'США', genres: 'Musical, Opera, Soprano, Classical, Legit Voice', category: 'Classic/Orchestral' },
  { name: 'Kristin Chenoweth', country: 'США', genres: 'Musical, Coloratura Soprano, Operatic, Comedic, Wicked', category: 'Classic/Orchestral' },
  { name: 'Lea Salonga', country: 'Филиппины', genres: 'Musical, Disney Princess Voice, Clear, Soprano, Miss Saigon', category: 'Pop' },
  { name: 'Colm Wilkinson', country: 'Ирландия', genres: 'Musical, Tenor, Powerhouse, Les Misérables, Bring Him Home', category: 'Pop' },
  { name: 'Michael Ball', country: 'Великобритания', genres: 'Musical, Pop, Ballad, Baritone', category: 'Pop' },
  { name: 'Sarah Brightman', country: 'Великобритания', genres: 'Classical Crossover, Soprano, Operatic Pop, Time to Say Goodbye', category: 'Classic/Orchestral' },
  { name: 'Josh Groban', country: 'США', genres: 'Popera, Baritone, Classical Crossover, Ballad', category: 'Pop' },
  { name: 'Andrea Bocelli', country: 'Италия', genres: 'Opera, Tenor, Classical Crossover, Romantic', category: 'Classic/Orchestral' },
  { name: 'Il Divo', country: 'International', genres: 'Operatic Pop, Vocal Group, Harmonies, Romantic', category: 'Pop' },
  
  // --- DISNEY / ANIMATION STYLE ---
  { name: 'Alan Menken', country: 'США', genres: 'Disney, Musical, Orchestral, Catchy, Little Mermaid, Aladdin', category: 'Classic/Orchestral' },
  { name: 'Randy Newman', country: 'США', genres: 'Disney, Jazz, Piano, Americana, Toy Story, Distinct Voice', category: 'Jazz/Soul' },
  { name: 'Phil Collins (Tarzan)', country: 'Великобритания', genres: 'Pop Rock, Tribal Drums, Emotional, Disney OST', category: 'Pop' },
  { name: 'Elton John (Lion King)', country: 'Великобритания', genres: 'Pop Rock, African Influence, Epic, Circle of Life', category: 'Pop' },
  { name: 'Danny Elfman (Nightmare)', country: 'США', genres: 'Gothic, Musical, Orchestral, Whimsical, Jack Skellington', category: 'Classic/Orchestral' },
  
  // --- VOCAL LEGENDS (CLASSIC POP) ---
  { name: 'Elvis Presley', country: 'США', genres: 'Rock and Roll, Rockabilly, Gospel, Blues, Crooner, King', category: 'Rock/Metal' },
  { name: 'Roy Orbison', country: 'США', genres: 'Rock and Roll, Pop, Operatic, Emotional, Falsetto', category: 'Pop' },
  { name: 'Tom Jones', country: 'Великобритания', genres: 'Pop, Soul, R&B, Powerful Baritone, Sex Bomb', category: 'Pop' },
  { name: 'Shirley Bassey', country: 'Великобритания', genres: 'Pop, Bond Theme, Powerful, Dramatic, Big Band', category: 'Jazz/Soul' },
  { name: 'Judy Garland', country: 'США', genres: 'Traditional Pop, Musical, Contralto, Over the Rainbow', category: 'Pop' },
  { name: 'Edith Piaf', country: 'Франция', genres: 'Chanson, Cabaret, Emotional, Vibrato, Accordion', category: 'Folk/Ethnic' },
  { name: 'Charles Aznavour', country: 'Франция', genres: 'Chanson, Tenor, Storytelling, Melancholic', category: 'Folk/Ethnic' },
  { name: 'Mireille Mathieu', country: 'Франция', genres: 'Chanson, Pop, Powerful Vocals', category: 'Pop' },
  { name: 'Luciano Pavarotti', country: 'Италия', genres: 'Opera, Tenor, High C, Bel Canto', category: 'Classic/Orchestral' },
  { name: 'Maria Callas', country: 'Греция', genres: 'Opera, Soprano, Dramatic, Bel Canto', category: 'Classic/Orchestral' },
  
  // --- A CAPPELLA / VOCAL GROUPS ---
  { name: 'Pentatonix', country: 'США', genres: 'A Cappella, Pop, Beatbox, Harmonies, Medley', category: 'Pop' },
  { name: 'The Manhattan Transfer', country: 'США', genres: 'Jazz, Vocal Group, Vocalese, Swing, A Cappella', category: 'Jazz/Soul' },
  { name: 'Take 6', country: 'США', genres: 'Gospel, Jazz, A Cappella, Sextet, Harmonies', category: 'Jazz/Soul' },
  { name: 'Voca People', country: 'Израиль', genres: 'A Cappella, Beatbox, Comedy, Alien', category: 'Pop' },
  { name: 'Gregorian', country: 'Германия', genres: 'Gregorian Chant, Pop Covers, Atmospheric, Monks', category: 'Classic/Orchestral' },
];
