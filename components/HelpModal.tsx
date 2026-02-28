import React, { useState } from 'react';
import { X, Zap, Dna, Music4, Settings2, Mic2, Globe, Disc3, Calculator, Library, Stethoscope, Layers, FileJson, Search, Save, Upload, Smartphone, Image as ImageIcon, Dice5, Download, Megaphone, PartyPopper, Bot, Sparkles, Shuffle, ChevronRight, BookOpen, Type, AlertTriangle, CheckCircle2, XCircle, BookA } from 'lucide-react';

interface HelpModalProps {
  onClose: () => void;
}

type HelpSection = 'start' | 'structure' | 'dictionary' | 'style' | 'lyrics' | 'mistakes' | 'pro';

export const HelpModal: React.FC<HelpModalProps> = ({ onClose }) => {
  const [activeSection, setActiveSection] = useState<HelpSection>('start');

  const menuItems = [
    { id: 'start', label: 'Быстрый старт', icon: <Zap className="w-4 h-4" /> },
    { id: 'structure', label: 'Анатомия хита (Структура)', icon: <Dna className="w-4 h-4" /> },
    { id: 'dictionary', label: 'Музыкальная база (Словарь)', icon: <BookA className="w-4 h-4" /> },
    { id: 'style', label: 'Секреты Стиля (Промпты)', icon: <Settings2 className="w-4 h-4" /> },
    { id: 'lyrics', label: 'Текст и Вокал (Лайфхаки)', icon: <Mic2 className="w-4 h-4" /> },
    { id: 'mistakes', label: 'Частые ошибки новичков', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'pro', label: 'PRO Инструменты', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-6xl h-[95vh] sm:h-[90vh] rounded-2xl flex flex-col shadow-2xl shadow-cyan-900/20 relative overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-700 bg-slate-900/95 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              Обучающий Гайд Suno Genius
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Layout: Sidebar + Content */}
        <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 lg:w-72 border-b md:border-b-0 md:border-r border-slate-700 bg-slate-900/50 shrink-0 overflow-x-auto md:overflow-y-auto custom-scrollbar">
            <div className="flex md:flex-col p-2 md:p-4 gap-1 md:gap-2 min-w-max md:min-w-0">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id as HelpSection)}
                  className={`flex items-center gap-3 px-3 md:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap md:whitespace-normal text-left ${
                    activeSection === item.id 
                      ? 'bg-cyan-900/40 text-cyan-400 border border-cyan-500/30 shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <span className={activeSection === item.id ? 'text-cyan-400' : 'text-slate-500'}>
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight className={`w-4 h-4 hidden md:block transition-transform ${activeSection === item.id ? 'opacity-100 translate-x-1' : 'opacity-0 -translate-x-2'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar bg-slate-900">
            <div className="max-w-3xl mx-auto animate-fade-in">
              
              {/* SECTION: START */}
              {activeSection === 'start' && (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 p-6 rounded-2xl border border-cyan-500/20">
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                      <Zap className="w-6 h-6 text-yellow-400" />
                      Как создать свой первый хит
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                      Suno Genius Architect — это не просто генератор текста. Это переводчик с человеческого языка на язык, который идеально понимает нейросеть Suno v5.
                    </p>
                    
                    <div className="space-y-4">
                      <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                        <h4 className="text-cyan-400 font-bold text-md mb-2">Шаг 1: Напишите идею</h4>
                        <p className="text-sm text-slate-300">В поле "О чем песня?" опишите сюжет своими словами. Не нужно рифмовать.</p>
                        <div className="mt-2 bg-slate-900 p-3 rounded-lg border border-slate-700 font-mono text-xs text-slate-400">
                          <span className="text-green-400">Пример:</span> "Кот украл сосиску со стола, пока хозяин отвернулся. Эпичная погоня по всей квартире."
                        </div>
                      </div>

                      <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                        <h4 className="text-cyan-400 font-bold text-md mb-2">Шаг 2: Выберите жанр и настроение</h4>
                        <p className="text-sm text-slate-300">Выберите базовый жанр (например, Rock) и настроение (Epic, Aggressive). Архитектор сам подберет нужные инструменты и BPM.</p>
                      </div>

                      <div className="bg-slate-800/80 p-5 rounded-xl border border-slate-700">
                        <h4 className="text-cyan-400 font-bold text-md mb-2">Шаг 3: Нажмите Generate</h4>
                        <p className="text-sm text-slate-300">ИИ сам распишет куплеты, добавит теги гитарного соло, расставит бэк-вокал и сформирует идеальный промпт. Вам останется только нажать "Копировать" и вставить результат в Suno!</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: STRUCTURE */}
              {activeSection === 'structure' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-2">Анатомия хита (Структура)</h3>
                  
                  <p className="text-sm text-slate-300">
                    Новички часто пишут текст сплошняком. Suno так не понимает. Чтобы песня звучала профессионально, ей нужны <strong>мета-теги</strong> (структурные блоки).
                  </p>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                      <h4 className="text-indigo-400 font-bold text-sm mb-2 font-mono">[Verse] (Куплет)</h4>
                      <p className="text-xs text-slate-300">Здесь мы рассказываем историю. Инструменты играют спокойнее, вокал звучит более ровно. Обычно в песнях 2-3 куплета.</p>
                    </div>

                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                      <h4 className="text-fuchsia-400 font-bold text-sm mb-2 font-mono">[Pre-Chorus] (Распевка)</h4>
                      <p className="text-xs text-slate-300">Короткий переход (2-4 строки) между куплетом и припевом. Задача — нагнетать энергию перед взрывом. Барабаны ускоряются, вокал становится выше.</p>
                    </div>

                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                      <h4 className="text-yellow-400 font-bold text-sm mb-2 font-mono">[Chorus] (Припев)</h4>
                      <p className="text-xs text-slate-300">Кульминация песни. Самая громкая часть, главная мысль, запоминающийся мотив. Повторяется несколько раз за песню.</p>
                    </div>

                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                      <h4 className="text-teal-400 font-bold text-sm mb-2 font-mono">[Bridge] (Бридж / Мост)</h4>
                      <p className="text-xs text-slate-300">Вставляется ближе к концу (после второго припева). Резкая смена ритма, тональности или настроения, чтобы слушатель не заскучал.</p>
                    </div>
                  </div>

                  <div className="bg-green-900/20 p-5 rounded-xl border border-green-500/30 mt-6">
                    <h4 className="text-green-400 font-bold text-md mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Пример идеальной поп-структуры
                    </h4>
                    <div className="flex flex-wrap gap-2 font-mono text-xs">
                      <span className="bg-slate-800 px-2 py-1 rounded text-slate-300">[Intro]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-indigo-300">[Verse 1]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-fuchsia-300">[Pre-Chorus]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-yellow-300">[Chorus]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-indigo-300">[Verse 2]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-yellow-300">[Chorus]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-teal-300">[Bridge]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-yellow-300">[Chorus]</span> ➔
                      <span className="bg-slate-800 px-2 py-1 rounded text-slate-300">[Outro]</span>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: DICTIONARY */}
              {activeSection === 'dictionary' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-2">Музыкальная база (Простым языком)</h3>
                  
                  <p className="text-sm text-slate-300">
                    В программе много настроек, которые могут запутать, если вы не музыкант. Здесь мы объясняем каждую из них "на пальцах", чтобы вы понимали, что именно вы крутите.
                  </p>

                  <div className="space-y-4">
                    {/* BPM */}
                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-cyan-400 font-bold text-md mb-2">Темп (BPM - Удары в минуту)</h4>
                      <p className="text-sm text-slate-300 mb-2">Это скорость пульса вашей песни. Чем больше цифра, тем быстрее трек.</p>
                      <ul className="list-disc ml-5 text-xs text-slate-400 space-y-1">
                        <li><strong className="text-slate-200">60-80 BPM:</strong> Медляк, баллада, чтобы поплакать или расслабиться.</li>
                        <li><strong className="text-slate-200">90-110 BPM:</strong> Качающий хип-хоп, R&B или средняя поп-музыка.</li>
                        <li><strong className="text-slate-200">120-130 BPM:</strong> Стандартная танцевальная музыка (клубняк, хаус).</li>
                        <li><strong className="text-slate-200">140+ BPM:</strong> Рок, метал, агрессия, быстрый драм-н-бейс или дабстеп.</li>
                      </ul>
                    </div>

                    {/* KEY */}
                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-fuchsia-400 font-bold text-md mb-2">Тональность (Key - Буквы C, D, E...)</h4>
                      <p className="text-sm text-slate-300 mb-2">Это базовая нота, фундамент песни. Если вы не музыкант — вам вообще не обязательно её трогать (оставьте "Auto").</p>
                      <p className="text-xs text-slate-400"><strong>Зачем это нужно:</strong> Если вы делаете альбом из 5 треков и хотите, чтобы они звучали как единое целое (или плавно перетекали друг в друга), ставьте им всем одну тональность (например, C).</p>
                    </div>

                    {/* SCALE */}
                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-yellow-400 font-bold text-md mb-2">Лад (Scale)</h4>
                      <p className="text-sm text-slate-300 mb-2">Это "настроение" вашего фундамента. От него зависит, какие эмоции вызовет песня.</p>
                      <ul className="list-disc ml-5 text-xs text-slate-400 space-y-1">
                        <li><strong className="text-slate-200">Major (Мажор):</strong> Звучит радостно, торжественно, по-детски или как гимн.</li>
                        <li><strong className="text-slate-200">Minor (Минор):</strong> Звучит грустно, лирично, мрачно или эпично (90% современных хитов — минорные).</li>
                        <li><strong className="text-slate-200">Harmonic Minor:</strong> Дает восточный, арабский или мистический оттенок (отлично для кальянного рэпа или восточных сказок).</li>
                        <li><strong className="text-slate-200">Pentatonic:</strong> Отлично для блюза, кантри или азиатских мотивов.</li>
                      </ul>
                    </div>

                    {/* ARRANGEMENT */}
                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-teal-400 font-bold text-md mb-2">Аранжировка (Звуки и Инструменты)</h4>
                      <p className="text-sm text-slate-300 mb-2">В настройках структуры вы можете выбирать инструменты. Вот что они значат:</p>
                      <ul className="list-disc ml-5 text-xs text-slate-400 space-y-1">
                        <li><strong className="text-slate-200">Pads (Пэды):</strong> Фоновый гудящий звук, создающий атмосферу (как в космосе или в церкви).</li>
                        <li><strong className="text-slate-200">Lead (Лид):</strong> Главный синтезатор, который играет основную мелодию (самый яркий звук).</li>
                        <li><strong className="text-slate-200">Distortion (Дисторшн):</strong> Эффект "грязной", рычащей гитары для рока и метала.</li>
                        <li><strong className="text-slate-200">808 Bass:</strong> Очень низкий, гудящий бас, который "качает" сабвуфер (основа современного рэпа).</li>
                      </ul>
                    </div>

                    {/* VOCALS */}
                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-indigo-400 font-bold text-md mb-2">Вокал (Vocal Style)</h4>
                      <p className="text-sm text-slate-300 mb-2">В режиме "Джингл" и в настройках стиля можно указать манеру пения:</p>
                      <ul className="list-disc ml-5 text-xs text-slate-400 space-y-1">
                        <li><strong className="text-slate-200">Sung:</strong> Обычное пение.</li>
                        <li><strong className="text-slate-200">Spoken:</strong> Разговорная речь (диктор, подкастер).</li>
                        <li><strong className="text-slate-200">Falsetto:</strong> Очень высокий, тонкий голос (как у The Weeknd).</li>
                        <li><strong className="text-slate-200">Belting:</strong> Мощный крик/пение на опоре (как у Адель).</li>
                        <li><strong className="text-slate-200">Raspy:</strong> Вокал с хрипотцой (как у Луи Армстронга или рок-звезд).</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: STYLE */}
              {activeSection === 'style' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-2">Секреты Стиля (Промпты)</h3>
                  
                  <p className="text-sm text-slate-300">
                    Suno v5 отлично понимает сложные музыкальные термины. Одно слово "Rock" даст скучный результат. Нужно описывать звук как звукорежиссер.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-red-900/10 p-4 rounded-xl border border-red-500/20">
                      <h4 className="text-red-400 font-bold text-sm mb-2 flex items-center gap-2"><XCircle className="w-4 h-4"/> Плохой стиль</h4>
                      <div className="bg-slate-900 p-2 rounded border border-slate-700 font-mono text-xs text-slate-400">
                        Rock, male vocal, fast
                      </div>
                      <p className="text-xs text-slate-400 mt-2">Слишком общо. Suno выберет самые заезженные сэмплы.</p>
                    </div>

                    <div className="bg-green-900/10 p-4 rounded-xl border border-green-500/20">
                      <h4 className="text-green-400 font-bold text-sm mb-2 flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Хороший стиль</h4>
                      <div className="bg-slate-900 p-2 rounded border border-slate-700 font-mono text-xs text-slate-400">
                        Alternative rock, female raspy vocals, heavy distortion, stadium echo, 120 BPM
                      </div>
                      <p className="text-xs text-slate-400 mt-2">Много деталей, указан тип вокала, эффекты и темп.</p>
                    </div>
                  </div>

                  <div className="bg-indigo-900/20 p-5 rounded-xl border border-indigo-500/30 mt-6">
                    <h4 className="text-indigo-400 font-bold text-lg mb-3 flex items-center gap-2">
                      <Search className="w-5 h-5" />
                      Как работает Ghost Writer?
                    </h4>
                    <p className="text-sm text-slate-300 mb-3">
                      Не знаете, как описать стиль словами? Используйте поле <strong>"Референс"</strong> в настройках стиля.
                    </p>
                    <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 text-sm text-slate-300">
                      <p className="mb-2">Например, вы хотите трек в стиле Rammstein. Просто впишите:</p>
                      <code className="text-cyan-400 bg-slate-800 px-2 py-1 rounded">Rammstein - Du Hast</code>
                      <p className="mt-2 text-xs text-slate-400">
                        Нажмите кнопку анализа (лупа). ИИ разберет песню на молекулы и сам напишет идеальный промпт: <br/>
                        <span className="italic">"Industrial Metal, marching beat, deep male vocals, heavy synth bass, aggressive..."</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: LYRICS */}
              {activeSection === 'lyrics' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-2">Текст и Вокал (Лайфхаки)</h3>
                  
                  <div className="space-y-4">
                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-cyan-400 font-bold text-md mb-2 flex items-center gap-2"><Type className="w-5 h-5"/> Проблема с ударениями</h4>
                      <p className="text-sm text-slate-300 mb-3">
                        Suno — это американская нейросеть. Она не знает контекста русских слов. Если вы напишете "Я открыл замок", она может спеть "зАмок" вместо "замОк".
                      </p>
                      <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                        <p className="text-sm text-green-400 font-bold mb-1">Решение:</p>
                        <p className="text-xs text-slate-400">
                          На экране результата (вкладка "Итог") нажмите кнопку <strong>"Ударения"</strong>. Наш ИИ проанализирует текст и расставит ударения там, где Suno может ошибиться (например, "замОк" или "зАмок").
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                      <h4 className="text-fuchsia-400 font-bold text-md mb-2">Бэк-вокал и Эдлибы</h4>
                      <p className="text-sm text-slate-300 mb-3">
                        Чтобы заставить Suno петь на два голоса (или добавить эхо), используйте круглые скобки в тексте.
                      </p>
                      <div className="bg-slate-900 p-3 rounded-lg border border-slate-700 font-mono text-xs text-slate-300 space-y-1">
                        <p>Я иду вперед <span className="text-fuchsia-400">(только вперед!)</span></p>
                        <p>Мы не сдадимся <span className="text-fuchsia-400">(yeah, let's go)</span></p>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">То, что в скобках, споет хор или второй голос на заднем плане.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: MISTAKES */}
              {activeSection === 'mistakes' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-2">Частые ошибки новичков</h3>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-red-900/10 p-5 rounded-xl border border-red-500/20">
                      <h4 className="text-red-400 font-bold text-md mb-2">Ошибка 1: Конфликт Жанра и Темпа</h4>
                      <p className="text-sm text-slate-300 mb-2">
                        Вы выбрали жанр "Acoustic Lullaby" (Колыбельная), но поставили скорость "200 BPM" (очень быстро). Suno сойдет с ума и выдаст кашу.
                      </p>
                      <p className="text-xs text-green-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Как исправить: Используйте кнопку FIX (Prompt Doctor) сверху.
                      </p>
                    </div>

                    <div className="bg-red-900/10 p-5 rounded-xl border border-red-500/20">
                      <h4 className="text-red-400 font-bold text-md mb-2">Ошибка 2: Слишком длинный текст</h4>
                      <p className="text-sm text-slate-300 mb-2">
                        Suno генерирует куски по 2-4 минуты. Если вы впишете поэму на 10 куплетов, песня просто оборвется на середине.
                      </p>
                      <p className="text-xs text-green-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Как исправить: Следите за "Time Calculator" в редакторе структуры.
                      </p>
                    </div>

                    <div className="bg-red-900/10 p-5 rounded-xl border border-red-500/20">
                      <h4 className="text-red-400 font-bold text-md mb-2">Ошибка 3: Инструментальное соло с текстом</h4>
                      <p className="text-sm text-slate-300 mb-2">
                        Вы добавили блок <code className="bg-slate-800 px-1 rounded">[Guitar Solo]</code>, но написали внутри него текст песни. Suno попытается заставить гитару "петь" слова, что приведет к глитчам.
                      </p>
                      <p className="text-xs text-green-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Как исправить: Оставляйте блоки соло пустыми от текста.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: PRO */}
              {activeSection === 'pro' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white border-b border-slate-700 pb-2">PRO Инструменты</h3>
                  
                  <div className="bg-fuchsia-900/10 p-5 rounded-xl border border-fuchsia-500/20 mb-4">
                    <h4 className="text-fuchsia-400 font-bold text-lg mb-2 flex items-center gap-2"><Library className="w-5 h-5"/> Album Architect</h4>
                    <p className="text-sm text-slate-300 mb-3">Создайте концепт целого EP (мини-альбома) из 5 треков с единым стилем и сквозной историей.</p>
                    <p className="text-xs text-slate-400 mb-3">Кнопка "Загрузить в редактор" под каждым треком переносит все его настройки (включая сгенерированную структуру) в основной редактор для немедленной генерации.</p>
                  </div>

                  <div className="bg-teal-900/10 p-5 rounded-xl border border-teal-500/20 mb-4">
                    <h4 className="text-teal-400 font-bold text-lg mb-2 flex items-center gap-2"><Stethoscope className="w-5 h-5"/> Prompt Doctor</h4>
                    <p className="text-sm text-slate-300 mb-2">Нажмите кнопку <strong>FIX</strong> (иконка пульса) в верхней панели редактора.</p>
                    <p className="text-xs text-slate-400">ИИ проверит ваш текущий проект на ошибки (например, конфликт BPM и жанра, нелогичная структура) и автоматически исправит их, объяснив причину.</p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
