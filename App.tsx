
import React, { useState, useEffect } from 'react';
import { 
  GOSPEL_PORTRAITS, 
  CHAPTERS, 
  NAVIGATION_ITEMS, 
  ALL_FEATURES, 
  FEATURE_CATEGORIES, 
  UI_STRINGS 
} from './constants';
import { GospelPortrait, Chapter, ChatMessage, PageState, GospelType, Language, UserProgress } from './types';
import { 
  Search, 
  MessageSquare, 
  X, 
  Send, 
  ChevronRight, 
  Info, 
  History, 
  BookOpen, 
  ArrowLeft, 
  Download, 
  Users, 
  Lightbulb, 
  Globe, 
  Layout, 
  Moon, 
  Sun as SunIcon, 
  Bookmark, 
  Award, 
  Bell, 
  Settings, 
  Maximize2,
  Library,
  Scale,
  Compass,
  Zap,
  Shield,
  Heart,
  Sun,
  Activity,
  Flame,
  GraduationCap,
  Layers,
  Box,
  Cpu,
  Database,
  Type,
  Coins,
  Anchor,
  Wind,
  Mountain,
  MapPin,
  Clock,
  Briefcase,
  PenTool,
  Trello,
  Filter,
  Mic,
  Video,
  Target,
  CheckCircle,
  Star,
  Calendar
} from 'lucide-react';
import { askStudyAssistant } from './services/geminiService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>('home');
  const [lang, setLang] = useState<Language>('en');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedGospel, setSelectedGospel] = useState<GospelPortrait | null>(null);
  const [activeTool, setActiveTool] = useState<any | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('criticism');
  
  const [progress, setProgress] = useState<UserProgress>({
    chaptersRead: [1],
    quizzesCompleted: [],
    bookmarks: [],
    lastVisited: new Date().toISOString()
  });

  const t = UI_STRINGS[lang];

  useEffect(() => {
    setMessages([
      { role: 'assistant', content: lang === 'am' ? 'ወደ ሊቃውንት መሥሪያ ቤት በደህና መጡ። ዛሬ የትኛውን መሣሪያ መጠቀም ይፈልጋሉ?' : 'Welcome to the Scholar\'s Workbench. Which of our 100+ tools would you like to launch today?' }
    ]);
  }, [lang]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('dark-mode');
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg: ChatMessage = { role: 'user', content: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsTyping(true);
    const response = await askStudyAssistant(chatInput, lang);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  const launchTool = (tool: any) => {
    setActiveTool(tool);
    window.scrollTo(0, 0);
  };

  const closeTool = () => {
    setActiveTool(null);
  };

  const renderToolContent = () => {
    if (!activeTool) return null;

    // A generic but interactive tool interface based on tool type
    return (
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
        <div className="flex items-center justify-between">
          <button onClick={closeTool} className="flex items-center gap-3 text-sm font-bold text-slate-400 hover:text-[#1a434d] transition-all group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> {t.back}
          </button>
          <div className="flex gap-4">
            <button className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-slate-400"><Bookmark className="w-5 h-5" /></button>
            <button className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 text-slate-400"><Maximize2 className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-[#1a434d] p-12 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full pointer-events-none"></div>
               <div className="relative z-10 flex items-start gap-8">
                 <div className="w-20 h-20 bg-[#c5a059] rounded-3xl flex items-center justify-center shadow-2xl shrink-0">
                    {React.cloneElement(activeTool.icon as React.ReactElement<any>, { className: "w-10 h-10 text-[#1a434d]" })}
                 </div>
                 <div>
                   <h2 className="text-4xl serif-title font-bold mb-4">{activeTool.title[lang]}</h2>
                   <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
                     {lang === 'am' ? 'በማርቆስ ኤል ስትራውስ ጥናት ላይ የተመሠረተ በይነተገናኝ የአካዳሚክ መሣሪያ።' : 'Interactive academic tool based on Mark L. Strauss’s comprehensive survey of the Gospels.'}
                   </p>
                 </div>
               </div>
            </div>

            {/* Simulated Interactive Area */}
            <div className="bg-white dark:bg-slate-800 p-12 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-700 min-h-[500px] flex flex-col items-center justify-center text-center space-y-8">
              {activeTool.type === 'interactive' && (
                <>
                  <Activity className="w-24 h-24 text-[#c5a059] animate-pulse" />
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-[#1a434d] dark:text-slate-100">Live Workspace Activated</h3>
                    <p className="text-slate-500 max-w-md mx-auto">Manipulate variables, compare primary sources, and generate exegesis reports in this live scholarly environment.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                     <button className="py-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 font-bold text-sm hover:border-[#c5a059] transition-all">Initialize Data</button>
                     <button className="py-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 font-bold text-sm hover:border-[#c5a059] transition-all">Run Exegesis</button>
                  </div>
                </>
              )}
              {activeTool.type === 'ai' && (
                <>
                  <Cpu className="w-24 h-24 text-[#c5a059] animate-spin-slow" />
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-[#1a434d] dark:text-slate-100">Neural Academic Engine</h3>
                    <p className="text-slate-500 max-w-md mx-auto">This tool uses a specialized large language model fine-tuned on first-century history and Gospel exegesis.</p>
                  </div>
                  <button onClick={() => setIsChatOpen(true)} className="px-10 py-4 bg-[#1a434d] text-white font-bold rounded-2xl shadow-xl flex items-center gap-3">
                    Launch Socratic Partner <MessageSquare className="w-5 h-5" />
                  </button>
                </>
              )}
              {activeTool.type === 'quiz' && (
                <>
                  <Award className="w-24 h-24 text-[#c5a059]" />
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-[#1a434d] dark:text-slate-100">Certification Assessment</h3>
                    <p className="text-slate-500 max-w-md mx-auto">15 Minutes | 20 Questions | Pass Mark: 80%</p>
                  </div>
                  <button className="px-12 py-4 bg-[#c5a059] text-[#1a434d] font-bold rounded-2xl shadow-xl">Start Exam</button>
                </>
              )}
              {activeTool.type === 'static' && (
                <>
                  <Library className="w-24 h-24 text-[#c5a059]" />
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-[#1a434d] dark:text-slate-100">Archival Knowledge Base</h3>
                    <p className="text-slate-500 max-w-md mx-auto">A comprehensive collection of high-resolution manuscripts, archaeological records, and primary source citations.</p>
                  </div>
                  <div className="grid grid-cols-3 gap-6 w-full">
                     {[1,2,3].map(i => <div key={i} className="aspect-square bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700 animate-pulse"></div>)}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white dark:bg-slate-800 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-xl">
              <h4 className="font-bold text-xs uppercase tracking-[0.3em] text-[#c5a059] mb-8">Quick Resources</h4>
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-2xl cursor-pointer transition-colors group">
                   <div className="w-10 h-10 bg-[#1a434d] rounded-xl flex items-center justify-center text-white"><Download className="w-5 h-5"/></div>
                   <div className="flex-1">
                      <p className="text-sm font-bold group-hover:text-[#c5a059]">Study Module PDF</p>
                      <p className="text-[10px] text-slate-400">12.4 MB • Academic</p>
                   </div>
                </div>
                <div className="flex items-center gap-4 p-4 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-2xl cursor-pointer transition-colors group">
                   <div className="w-10 h-10 bg-[#1a434d] rounded-xl flex items-center justify-center text-white"><Video className="w-5 h-5"/></div>
                   <div className="flex-1">
                      <p className="text-sm font-bold group-hover:text-[#c5a059]">Strauss Lecture Clip</p>
                      <p className="text-[10px] text-slate-400">04:22 • Interactive</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="bg-[#c5a059] p-10 rounded-[2.5rem] text-[#1a434d] shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full"></div>
               <h4 className="font-bold text-lg mb-4">Scholar Tips</h4>
               <p className="text-sm leading-relaxed mb-6 font-medium">Use the horizontal reading method when examining this specific tool to see how each portrait differentiates the event.</p>
               <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">Read Methodology <ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {/* Search and Stats Bar */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="relative w-full md:w-1/2">
          <input 
            type="text" 
            placeholder={t.placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl px-12 py-4 focus:outline-none focus:ring-2 focus:ring-[#c5a059] shadow-sm text-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="bg-[#1a434d] p-4 rounded-2xl text-white flex-1 md:flex-none flex items-center gap-3 shadow-lg">
            <Award className="w-6 h-6 text-[#c5a059]" />
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Milestone</p>
              <p className="text-sm font-bold">100-Tool Master</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 flex-1 md:flex-none flex items-center gap-3 shadow-sm">
            <Activity className="w-6 h-6 text-[#c5a059]" />
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Active Session</p>
              <p className="text-sm font-bold">Exegesis Desk</p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Navigation Dashboard */}
      <section className="bg-white dark:bg-slate-800 rounded-[3.5rem] p-12 shadow-2xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#c5a059]/5 rounded-bl-full pointer-events-none"></div>
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Categories Sidebar */}
          <div className="w-full lg:w-72 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.4em] text-slate-400 mb-8 px-6">100 Portals</h3>
            <div className="space-y-2">
              {FEATURE_CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full flex items-center gap-5 px-8 py-5 rounded-[1.5rem] transition-all font-bold text-sm ${
                    activeCategory === cat.id 
                      ? 'bg-[#1a434d] text-white shadow-2xl scale-[1.02]' 
                      : 'hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-500'
                  }`}
                >
                  <div className={`${activeCategory === cat.id ? 'text-[#c5a059]' : 'text-slate-300'}`}>
                    {cat.icon}
                  </div>
                  <span className="flex-1 text-left">{cat.label[lang]}</span>
                  {activeCategory === cat.id && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
            </div>
            
            <div className="mt-12 p-8 bg-slate-50 dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-700">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Tool Status</p>
               <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Interactive</span>
                    <span className="font-bold text-[#c5a059]">42 Active</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">AI Modules</span>
                    <span className="font-bold text-green-500">24 Ready</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="flex-1">
             <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
               {ALL_FEATURES
                .filter(f => f.cat === activeCategory)
                .filter(f => f.title[lang].toLowerCase().includes(searchQuery.toLowerCase()))
                .map(feature => (
                 <div 
                   key={feature.id} 
                   onClick={() => launchTool(feature)}
                   className="feature-card bg-slate-50/50 dark:bg-slate-900/50 p-8 rounded-[2.5rem] border border-transparent hover:border-[#c5a059]/40 group cursor-pointer relative overflow-hidden"
                 >
                   <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 rounded-full bg-[#c5a059] flex items-center justify-center text-white"><Maximize2 className="w-4 h-4" /></div>
                   </div>
                   <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-8 shadow-md group-hover:rotate-12 transition-transform">
                     {React.cloneElement(feature.icon as React.ReactElement<any>, { className: "w-7 h-7 text-[#1a434d] group-hover:text-[#c5a059]" })}
                   </div>
                   <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3 group-hover:text-[#1a434d] dark:group-hover:text-[#c5a059] transition-colors">{feature.title[lang]}</h4>
                   <p className="text-xs text-slate-500 leading-relaxed mb-8">Access advanced Gospel exegesis and historical data mapping in this workspace.</p>
                   <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-[#c5a059] transition-colors">
                     {feature.type === 'ai' ? 'Engage AI' : feature.type === 'quiz' ? 'Take Test' : 'Open Module'} <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </div>
                 </div>
               ))}
             </div>
             {ALL_FEATURES.filter(f => f.cat === activeCategory).length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4 py-20">
                   <Search className="w-16 h-16 opacity-20" />
                   <p className="font-bold tracking-widest uppercase text-xs">No matching tools found</p>
                </div>
             )}
          </div>
        </div>
      </section>
    </div>
  );

  const renderHome = () => (
    <div className="space-y-32 animate-in fade-in duration-1000">
      {/* Dynamic Hero Section */}
      <section className="relative h-[700px] overflow-hidden rounded-[3.5rem] shadow-4xl group">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543165365-07232ed12fad?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a434d] via-[#1a434d]/98 to-transparent"></div>
        <div className="relative h-full flex flex-col justify-center px-16 md:px-24 max-w-5xl">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-1.5 accent-gold-bg rounded-full"></div>
            <span className="text-amber-400 font-bold tracking-[0.4em] text-sm uppercase">{t.subtitle}</span>
          </div>
          <h2 className={`text-7xl md:text-9xl text-white serif-title font-bold mb-10 leading-tight ${lang === 'am' ? 'text-6xl md:text-8xl' : ''}`}>
            {t.heroTitle}
          </h2>
          <p className="text-slate-300 text-2xl max-w-3xl mb-16 leading-relaxed font-light">
            {t.heroDesc}
          </p>
          <div className="flex flex-wrap gap-8">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className="px-12 py-6 accent-gold-bg text-[#1a434d] font-bold rounded-[2rem] hover:brightness-110 transition-all flex items-center gap-5 shadow-3xl hover:-translate-y-2"
            >
              {t.exploreBtn} <ChevronRight className="w-8 h-8" />
            </button>
            <button 
              onClick={() => setCurrentPage('dlf')}
              className="px-12 py-6 border-2 border-white/20 text-white font-bold rounded-[2rem] hover:bg-white hover:text-[#1a434d] transition-all flex items-center gap-5"
            >
              Deep Dive Portal <Globe className="w-8 h-8" />
            </button>
          </div>
        </div>
      </section>

      {/* Portrait Grid Section */}
      <section className="space-y-20">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h3 className="text-5xl serif-title font-bold text-[#1a434d] dark:text-slate-100">
            {lang === 'am' ? 'አራቱ ሥዕሎች' : 'The Four Portraits'}
          </h3>
          <p className="text-slate-500 text-lg italic max-w-2xl mx-auto">"Diverse perspectives that together reveal the full radiance of Christ."</p>
          <div className="w-32 h-1.5 accent-gold-bg mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {GOSPEL_PORTRAITS.map((gospel) => (
            <div 
              key={gospel.type} 
              onClick={() => { setSelectedGospel(gospel); setCurrentPage('gospel-detail'); }}
              className="group cursor-pointer bg-white dark:bg-slate-800 rounded-[3rem] border border-slate-100 dark:border-slate-700 p-10 hover:-translate-y-6 transition-all duration-500 shadow-2xl relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-3 h-full ${gospel.color}`}></div>
              <div className="mb-12 flex justify-between items-start">
                <div className={`p-6 rounded-[2rem] ${gospel.color} text-white shadow-2xl ring-8 ring-slate-50 dark:ring-slate-900`}>
                   {gospel.type === 'Matthew' && <Shield className="w-10 h-10" />}
                   {gospel.type === 'Mark' && <Zap className="w-10 h-10" />}
                   {gospel.type === 'Luke' && <Heart className="w-10 h-10" />}
                   {gospel.type === 'John' && <Sun className="w-10 h-10" />}
                </div>
              </div>
              <h4 className="text-4xl serif-title font-bold text-slate-800 dark:text-slate-100 mb-4">{lang === 'am' ? (gospel.type === 'Matthew' ? 'ማቴዎስ' : gospel.type === 'Mark' ? 'ማርቆስ' : gospel.type === 'Luke' ? 'ሉቃስ' : 'ዮሐንስ') : gospel.type}</h4>
              <p className={`text-xs font-bold uppercase tracking-[0.2em] ${gospel.secondaryColor} mb-8`}>{gospel.subtitle[lang]}</p>
              <p className="text-base text-slate-500 leading-relaxed line-clamp-4 flex-1">{gospel.theme[lang]}</p>
              <div className="mt-12 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c5a059]">Enter Portrait Study</span>
                <div className="w-10 h-10 rounded-full bg-[#1a434d] flex items-center justify-center text-white"><ChevronRight className="w-6 h-6" /></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${isDarkMode ? 'dark bg-slate-900' : 'bg-[#fdfbf7]'}`}>
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-3xl border-b border-slate-100 dark:border-slate-800 py-6 px-12 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-5 cursor-pointer group" onClick={() => { setCurrentPage('home'); closeTool(); }}>
          <div className="bg-[#1a434d] p-3 rounded-2xl group-hover:rotate-12 transition-transform shadow-2xl">
            <BookOpen className="w-8 h-8 text-[#c5a059]" />
          </div>
          <div>
            <h1 className="text-xl serif-title font-bold tracking-tight text-[#1a434d] dark:text-slate-100">
              {t.title}
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em]">{t.subtitle}</p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400">
          {NAVIGATION_ITEMS.map((item) => (
            <button 
              key={item.label}
              onClick={() => { setCurrentPage(item.page as PageState); closeTool(); }}
              className={`hover:text-[#1a434d] dark:hover:text-[#c5a059] transition-all relative py-2 ${currentPage === item.page ? 'text-[#1a434d] dark:text-[#c5a059]' : ''}`}
            >
              {t[item.page as keyof typeof t] || item.label}
              {currentPage === item.page && <div className="absolute bottom-0 left-0 w-full h-1 accent-gold-bg rounded-full shadow-lg"></div>}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button onClick={toggleDarkMode} className="p-4 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-500 hover:text-[#c5a059] transition-all shadow-inner">
            {isDarkMode ? <SunIcon className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-2xl p-2 shadow-inner">
             <button onClick={() => setLang('en')} className={`px-5 py-2 text-[10px] font-bold rounded-xl transition-all ${lang === 'en' ? 'bg-[#1a434d] text-white shadow-xl' : 'text-slate-400'}`}>EN</button>
             <button onClick={() => setLang('am')} className={`px-5 py-2 text-[10px] font-bold rounded-xl transition-all ${lang === 'am' ? 'bg-[#1a434d] text-white shadow-xl' : 'text-slate-400'}`}>አማ</button>
          </div>
          <button className="hidden md:flex px-10 py-3 bg-[#c5a059] text-[#1a434d] rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] hover:brightness-105 transition-all shadow-2xl active:scale-95">
             Student Hub
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-12 py-16">
        {activeTool ? renderToolContent() : (
          <>
            {currentPage === 'home' && renderHome()}
            {currentPage === 'dashboard' && renderDashboard()}
            {currentPage === 'resources' && <div className="p-40 text-center text-slate-400 italic">Accessing Scholarly Vault...</div>}
            {currentPage === 'dlf' && <div className="p-40 text-center text-slate-400 italic">Initiating Advanced Lens...</div>}
            
            {currentPage === 'gospel-detail' && selectedGospel && (
              <div className="animate-in fade-in slide-in-from-right-8 duration-700 space-y-16">
                <button onClick={() => setCurrentPage('home')} className="flex items-center gap-4 text-sm font-bold text-slate-400 hover:text-[#1a434d] transition-all group">
                  <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" /> {t.back}
                </button>
                <div className="grid lg:grid-cols-12 gap-20">
                  <div className="lg:col-span-8 space-y-16">
                    <div className="space-y-8">
                      <div className={`inline-block px-8 py-3 rounded-2xl ${selectedGospel.color} text-white text-[10px] font-bold uppercase tracking-[0.4em] shadow-3xl`}>
                        {selectedGospel.symbolName[lang]} Perspective
                      </div>
                      <h2 className="text-8xl serif-title font-bold text-slate-900 dark:text-slate-100">{selectedGospel.type}</h2>
                      <p className={`text-4xl font-medium italic ${selectedGospel.secondaryColor}`}>{selectedGospel.title[lang]}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-20 rounded-[4rem] shadow-4xl border border-slate-50 dark:border-slate-700 text-xl text-slate-600 dark:text-slate-400 space-y-16 relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-48 h-48 bg-[#c5a059]/10 rounded-bl-full"></div>
                       <div className="border-l-8 gold-border pl-12 italic text-3xl text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/80 py-12 pr-12 rounded-r-[2rem] shadow-inner leading-relaxed">
                         "{selectedGospel.keyVerse}"
                       </div>
                       {selectedGospel.sections.map((sec, i) => (
                         <div key={i} className="space-y-8">
                           <h4 className="text-4xl serif-title font-bold text-[#1a434d] dark:text-[#c5a059] flex items-center gap-6">
                             <div className="w-4 h-12 accent-gold-bg rounded-full shadow-lg"></div>
                             {sec.title[lang]}
                           </h4>
                           <p className="leading-relaxed text-2xl">{sec.content[lang]}</p>
                         </div>
                       ))}
                    </div>
                  </div>
                  <div className="lg:col-span-4 space-y-12">
                     <div className={`${selectedGospel.color} p-16 rounded-[4rem] text-white shadow-4xl relative overflow-hidden group`}>
                        <div className="absolute -bottom-32 -right-32 opacity-10 group-hover:scale-125 transition-transform duration-1000">
                           {selectedGospel.type === 'Matthew' && <Shield className="w-80 h-80" />}
                           {selectedGospel.type === 'Mark' && <Zap className="w-80 h-80" />}
                           {selectedGospel.type === 'Luke' && <Heart className="w-80 h-80" />}
                           {selectedGospel.type === 'John' && <Sun className="w-80 h-80" />}
                        </div>
                        <h3 className="text-3xl serif-title font-bold mb-10 accent-gold">Portal Summary</h3>
                        <p className="text-slate-100 text-xl leading-relaxed mb-16">{selectedGospel.theme[lang]}</p>
                        <button className="w-full py-6 bg-white text-[#1a434d] font-bold rounded-[2rem] hover:bg-slate-100 transition-all flex items-center justify-center gap-5 shadow-3xl text-lg">
                           <Download className="w-8 h-8 text-[#c5a059]" /> {t.studyGuide}
                        </button>
                     </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <div className={`fixed bottom-10 right-10 z-[100] transition-all duration-500 transform ${isChatOpen ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-20 scale-90 opacity-0 pointer-events-none'}`}>
        <div className="bg-white dark:bg-slate-800 w-[450px] md:w-[600px] h-[750px] rounded-[4rem] shadow-4xl flex flex-col overflow-hidden border border-slate-100 dark:border-slate-700 ring-2 ring-[#c5a059]/30">
          <div className="bg-[#1a434d] p-10 flex justify-between items-center text-white relative">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#c5a059]"></div>
            <div className="flex items-center gap-6">
               <div className="relative">
                 <div className="w-16 h-16 rounded-[2rem] bg-white/10 flex items-center justify-center backdrop-blur-3xl border border-white/20 shadow-inner">
                    <GraduationCap className="w-10 h-10 text-[#c5a059]" />
                 </div>
                 <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-400 border-4 border-[#1a434d]"></div>
               </div>
               <div>
                 <p className="font-bold text-2xl serif-title tracking-wide">{t.assistant}</p>
                 <p className="text-[10px] text-white/50 uppercase tracking-[0.4em]">Expert Mode: Exegesis Desk</p>
               </div>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="p-4 hover:bg-white/10 rounded-2xl transition-all"><X className="w-8 h-8" /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-12 space-y-10 bg-slate-50/80 dark:bg-slate-900/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-8 rounded-[2rem] text-lg leading-relaxed shadow-xl ${
                  msg.role === 'user' 
                    ? 'bg-[#c5a059] text-[#1a434d] rounded-br-none font-bold' 
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-700 rounded-bl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && <div className="flex gap-3 p-6"><div className="w-3 h-3 bg-[#c5a059] rounded-full animate-bounce"></div><div className="w-3 h-3 bg-[#c5a059] rounded-full animate-bounce [animation-delay:0.2s]"></div><div className="w-3 h-3 bg-[#c5a059] rounded-full animate-bounce [animation-delay:0.4s]"></div></div>}
          </div>

          <div className="p-10 bg-white dark:bg-slate-800 border-t border-slate-50 dark:border-slate-700 flex gap-5">
             <input 
               type="text" 
               value={chatInput}
               onChange={(e) => setChatInput(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
               placeholder={t.placeholder}
               className="flex-1 text-base bg-slate-50 dark:bg-slate-900 rounded-[1.5rem] px-8 py-6 focus:outline-none focus:ring-4 focus:ring-[#c5a059]/20 dark:text-white"
             />
             <button 
               onClick={handleSendMessage}
               disabled={!chatInput.trim() || isTyping}
               className="p-6 bg-[#1a434d] text-white rounded-[1.5rem] disabled:opacity-50 hover:brightness-125 transition-all shadow-2xl active:scale-95"
             >
               <Send className="w-8 h-8" />
             </button>
          </div>
        </div>
      </div>

      {!isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-12 right-12 bg-[#1a434d] text-white p-8 rounded-[2.5rem] shadow-4xl hover:scale-105 transition-all z-[90] group flex items-center gap-6 ring-8 ring-white dark:ring-slate-900"
        >
          <div className="bg-[#c5a059] p-4 rounded-2xl shadow-2xl group-hover:rotate-12 transition-transform">
            <MessageSquare className="w-8 h-8 text-[#1a434d]" />
          </div>
          <span className="font-bold whitespace-nowrap text-base pr-4 tracking-[0.2em] uppercase">
            {lang === 'am' ? 'ረዳቱን ጠይቅ' : 'Academic Chat'}
          </span>
        </button>
      )}

      <footer className="bg-[#1a434d] py-40 px-16 mt-40 text-white relative overflow-hidden border-t-[12px] border-[#c5a059]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10"></div>
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-4 gap-24 relative z-10">
          <div className="col-span-2 space-y-12">
            <div className="flex items-center gap-8">
              <div className="bg-white/10 p-5 rounded-[2rem] border border-white/20 backdrop-blur-3xl shadow-3xl">
                <BookOpen className="w-12 h-12 text-[#c5a059]" />
              </div>
              <div>
                <h4 className="serif-title font-bold text-5xl tracking-widest text-white">FOUR PORTRAITS</h4>
                <p className="text-[12px] font-bold text-[#c5a059] uppercase tracking-[0.6em] mt-2">Professional Study Desktop</p>
              </div>
            </div>
            <p className="text-slate-300 text-xl leading-relaxed max-w-2xl font-light">
              The definitive scholarly workspace companion for Gospel studies. 100+ specialized tools designed for rigorous historical-critical, literary, and theological analysis of Jesus of Nazareth.
            </p>
            <div className="flex gap-8">
               <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#c5a059] hover:text-[#1a434d] transition-all cursor-pointer shadow-2xl"><Globe className="w-8 h-8" /></div>
               <div className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#c5a059] hover:text-[#1a434d] transition-all cursor-pointer shadow-2xl"><Users className="w-8 h-8" /></div>
            </div>
          </div>
          <div className="space-y-10">
            <h5 className="font-bold text-xs uppercase tracking-[0.5em] text-[#c5a059]">Tool Portals</h5>
            <ul className="text-base font-medium text-slate-400 space-y-8">
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-4 group"><div className="w-2 h-2 rounded-full bg-[#c5a059] group-hover:w-4 transition-all"></div> Exegesis Workbench</li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-4 group"><div className="w-2 h-2 rounded-full bg-[#c5a059] group-hover:w-4 transition-all"></div> Greek Lexicon Lab</li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-4 group"><div className="w-2 h-2 rounded-full bg-[#c5a059] group-hover:w-4 transition-all"></div> 3D Archival Map</li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-4 group"><div className="w-2 h-2 rounded-full bg-[#c5a059] group-hover:w-4 transition-all"></div> AI Socratic Tutor</li>
            </ul>
          </div>
          <div className="space-y-10">
            <h5 className="font-bold text-xs uppercase tracking-[0.5em] text-[#c5a059]">Scholarship</h5>
            <ul className="text-base font-medium text-slate-400 space-y-8">
              <li className="hover:text-white cursor-pointer transition-colors">Mark L. Strauss Research</li>
              <li className="hover:text-white cursor-pointer transition-colors">Synoptic Problem Studies</li>
              <li className="hover:text-white cursor-pointer transition-colors">Historical Jesus Quests</li>
              <li className="hover:text-white cursor-pointer transition-colors">Theological Multi-dimensionality</li>
            </ul>
          </div>
        </div>
        <div className="mt-40 pt-16 border-t border-white/10 text-center text-[10px] text-slate-500 uppercase tracking-[0.6em] font-bold">
          © 2024 FOUR PORTRAITS STUDY • 100+ SCHOLARLY TOOLS ACTIVATED
        </div>
      </footer>
    </div>
  );
};

export default App;
