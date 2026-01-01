import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Zap, Layout, MessageSquare, 
  PenTool, History, LogOut, Check, 
  ChevronRight, Command, Brain, Rocket,
  Menu, X, CreditCard, Lock
} from 'lucide-react';

export default function App() {
  // --- STATE ---
  const [view, setView] = useState('landing'); // landing, auth, app
  const [user, setUser] = useState(null);
  const [credits, setCredits] = useState(10);
  const [activeTool, setActiveTool] = useState('blog');
  const [history, setHistory] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [inputText, setInputText] = useState('');
  const [generatedResult, setGeneratedResult] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // --- MOCK TOOLS ---
  const TOOLS = [
    { id: 'blog', name: 'Blog Post Writer', icon: PenTool, color: 'text-purple-500', bg: 'bg-purple-100', desc: 'SEO optimized articles.' },
    { id: 'tweet', name: 'Viral Tweet', icon: MessageSquare, color: 'text-blue-400', bg: 'bg-blue-100', desc: 'Short, punchy threads.' },
    { id: 'email', name: 'Cold Email', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-100', desc: 'High conversion sales mails.' },
  ];

  // --- ACTIONS ---
  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: 'Alex Developer', email: 'alex@demo.com', plan: 'Pro' });
    setView('app');
  };

  const generateContent = () => {
    if (credits <= 0) {
      alert("Out of credits! Please upgrade.");
      return;
    }
    if (!inputText) return;

    setIsGenerating(true);
    setGeneratedResult('');

    // Simulate AI Delay
    setTimeout(() => {
      let result = "";
      if (activeTool === 'blog') result = `Title: The Future of ${inputText}\n\nIn recent years, ${inputText} has revolutionized the industry. Experts suggest that by 2030, we will see...`;
      if (activeTool === 'tweet') result = `🧵 1/5: Just realized that ${inputText} is changing everything. 🤯\n\nHere is why you need to pay attention 👇 #Tech #Growth`;
      if (activeTool === 'email') result = `Subject: Quick question about ${inputText}\n\nHi there,\n\nI noticed you are interested in ${inputText}. We have a solution that scales this automatically...`;

      setGeneratedResult(result);
      setHistory([{ id: Date.now(), tool: activeTool, text: result, date: new Date().toLocaleDateString() }, ...history]);
      setCredits(prev => prev - 1);
      setIsGenerating(false);
    }, 2000);
  };

  // --- COMPONENTS ---

  // 1. LANDING PAGE
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-purple-500 selection:text-white">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            Nexus<span className="text-purple-400">AI</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition">Features</a>
            <a href="#" className="hover:text-white transition">Pricing</a>
            <a href="#" className="hover:text-white transition">Showcase</a>
          </div>
          <button 
            onClick={() => setView('auth')}
            className="px-5 py-2 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-200 transition"
          >
            Get Started
          </button>
        </nav>

        <div className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-bold mb-6">
            <Sparkles className="w-3 h-3" /> New: GPT-4o Integration
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
            Write content <br/> 10x faster with AI.
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Stop staring at a blank page. Generate high-quality blogs, emails, and social media posts in seconds using our advanced AI models.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button onClick={() => setView('auth')} className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:scale-105">
              Start Writing Free <ChevronRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl font-bold text-lg transition-all">
              View Demo
            </button>
          </div>
          
          <div className="mt-20 p-4 bg-slate-800/50 rounded-2xl border border-slate-700 backdrop-blur-sm">
            <img src="https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=1200" className="rounded-xl opacity-80" alt="Dashboard Preview" />
          </div>
        </div>
      </div>
    );
  }

  // 2. AUTH SCREEN
  if (view === 'auth') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-800 border border-slate-700 p-8 rounded-3xl shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
            <p className="text-slate-400">Enter your details to access Nexus AI.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
              <input type="email" placeholder="name@company.com" className="w-full mt-1 p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:border-purple-500 focus:outline-none transition" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">Password</label>
              <input type="password" placeholder="••••••••" className="w-full mt-1 p-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:border-purple-500 focus:outline-none transition" />
            </div>
            <button className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition shadow-lg shadow-purple-600/20">
              Sign In
            </button>
          </form>
          <button onClick={() => setView('landing')} className="w-full mt-4 text-slate-500 hover:text-white text-sm">
            &larr; Back to Home
          </button>
        </div>
      </div>
    );
  }

  // 3. MAIN DASHBOARD (APP)
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-slate-900">
      
      {/* SIDEBAR (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white p-4 h-screen sticky top-0">
        <div className="flex items-center gap-2 font-bold text-xl mb-10 px-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5" />
          </div>
          Nexus
        </div>

        <div className="space-y-1 flex-1">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-purple-600/20 text-purple-300 rounded-xl border border-purple-500/20">
            <Layout className="w-5 h-5" /> Dashboard
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition">
            <History className="w-5 h-5" /> History
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl transition">
            <CreditCard className="w-5 h-5" /> Billing
          </button>
        </div>

        <div className="p-4 bg-slate-800 rounded-xl border border-slate-700">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Credits</span>
            <span className="text-xs font-bold text-white">{credits}/10</span>
          </div>
          <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-purple-500" style={{ width: `${credits * 10}%` }}></div>
          </div>
          <button className="mt-3 w-full py-2 bg-white text-slate-900 text-xs font-bold rounded-lg hover:bg-slate-200">
            Upgrade Plan
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8">
          <div className="md:hidden flex items-center gap-2 font-bold text-slate-900">
            <Brain className="w-6 h-6 text-purple-600" /> Nexus
          </div>
          
          {/* Tool Selector (Desktop) */}
          <div className="hidden md:flex gap-4">
             {TOOLS.map(tool => (
               <button 
                 key={tool.id}
                 onClick={() => setActiveTool(tool.id)}
                 className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${activeTool === tool.id ? 'bg-slate-900 text-white' : 'bg-white text-slate-500 hover:bg-slate-100'}`}
               >
                 <tool.icon className="w-4 h-4" /> {tool.name}
               </button>
             ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500 uppercase">{user.plan} Plan</p>
            </div>
            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold border border-purple-200">
              AD
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* INPUT SECTION */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-xl ${TOOLS.find(t => t.id === activeTool).bg}`}>
                    {React.createElement(TOOLS.find(t => t.id === activeTool).icon, { className: `w-6 h-6 ${TOOLS.find(t => t.id === activeTool).color}` })}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{TOOLS.find(t => t.id === activeTool).name}</h2>
                    <p className="text-sm text-slate-500">{TOOLS.find(t => t.id === activeTool).desc}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase">Topic / Keywords</label>
                    <textarea 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      className="w-full mt-2 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none min-h-[120px]"
                      placeholder="e.g. The benefits of waking up early..."
                    ></textarea>
                  </div>
                  <button 
                    onClick={generateContent}
                    disabled={isGenerating}
                    className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    {isGenerating ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" /> Generate Content <span className="text-purple-200 text-xs ml-1">(1 Credit)</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* RECENT HISTORY */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <History className="w-4 h-4 text-slate-400" /> Recent Generations
                </h3>
                <div className="space-y-3">
                  {history.length === 0 ? (
                    <p className="text-sm text-slate-400 italic">No history yet.</p>
                  ) : (
                    history.slice(0, 3).map(item => (
                      <div key={item.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition">
                        <div className={`w-2 h-2 rounded-full ${item.tool === 'blog' ? 'bg-purple-500' : 'bg-blue-500'}`}></div>
                        <p className="text-sm font-medium text-slate-700 truncate flex-1">{item.text.substring(0, 30)}...</p>
                        <span className="text-xs text-slate-400">{item.date}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* OUTPUT SECTION */}
            <div className="h-full">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 h-full min-h-[500px] flex flex-col relative">
                <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900">AI Output</h3>
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><Check className="w-5 h-5" /></button>
                    <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"><Command className="w-5 h-5" /></button>
                  </div>
                </div>

                {generatedResult ? (
                  <div className="prose text-slate-700 animate-in fade-in duration-700 whitespace-pre-wrap leading-relaxed">
                    {generatedResult}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-300">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <Rocket className="w-8 h-8 opacity-20" />
                    </div>
                    <p>Ready to create.</p>
                    <p className="text-sm mt-2">Select a tool and start typing.</p>
                  </div>
                )}
                
                {isGenerating && (
                  <div className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                      <p className="font-bold text-purple-600 animate-pulse">Writing your masterpiece...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}


