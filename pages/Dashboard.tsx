
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { geminiService } from '../services/geminiService';
import { 
  PlusCircle, 
  TrendingUp, 
  BrainCircuit, 
  Calendar,
  Sun,
  Moon,
  CloudSun,
  ArrowRight,
  Activity,
  Smile,
  Frown,
  Meh
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user, moodLogs, addMoodLog } = useAuth();
  const navigate = useNavigate();
  const [moodInput, setMoodInput] = useState('');
  const [moodScore, setMoodScore] = useState(7);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const handleMoodSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moodInput.trim()) return;

    setIsAnalyzing(true);
    const analysis = await geminiService.analyzeSentiment(moodInput);
    
    addMoodLog({
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('en-US', { weekday: 'short' }),
        moodScore: moodScore,
        notes: moodInput,
        tags: [analysis.mood]
    });

    setMoodInput('');
    setIsAnalyzing(false);
  };

  // Generate chart data for the last 7 days
  // This ensures the graph always has points to render, even if there is only 1 log.
  const chartData = (() => {
    const data = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
        
        // Find the latest log that matches this day name
        // (Note: This matches by weekday name stored in moodLogs)
        const dayLogs = moodLogs.filter(log => log.date === dayName);
        const log = dayLogs.length > 0 ? dayLogs[dayLogs.length - 1] : null;

        data.push({
            name: dayName,
            score: log ? log.moodScore : 0
        });
    }
    return data;
  })();

  const hasLogs = moodLogs.length > 0;
  const latestLog = moodLogs[moodLogs.length - 1];

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-10">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-[500px] h-[500px] bg-purple-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100/50 pb-6">
        <div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            {greeting}, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-600 to-indigo-600">
              {user?.name}
            </span>
          </h1>
          <p className="text-gray-500 mt-3 text-lg font-light">Every emotion tells a story. What's yours today?</p>
        </div>
        <div className="flex items-center gap-3 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-sm border border-white/50">
           <Calendar className="text-teal-600" size={20} />
           <span className="text-gray-700 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Mood Logging - Main Card */}
        <div className="col-span-1 md:col-span-5 lg:col-span-4 bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col h-full relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
               <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                 Daily Check-in
               </h2>
               <div className="p-2 bg-teal-50 rounded-full text-teal-600">
                  <PlusCircle size={22}/>
               </div>
            </div>
            
            <form onSubmit={handleMoodSubmit} className="space-y-8">
              <div className="bg-gray-50/80 p-5 rounded-2xl border border-gray-100">
                <label className="flex justify-between text-sm font-semibold text-gray-600 mb-4">
                  <span>Mood Intensity</span>
                  <span className="text-teal-700 bg-teal-100 px-2 py-0.5 rounded-md">{moodScore}/10</span>
                </label>
                <div className="flex items-center gap-4">
                   <Frown size={20} className="text-gray-400" />
                   <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    value={moodScore} 
                    onChange={(e) => setMoodScore(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500 hover:accent-teal-400 transition-all"
                  />
                  <Smile size={20} className="text-gray-400" />
                </div>
              </div>

              <div className="group/input relative">
                 <textarea 
                  value={moodInput}
                  onChange={(e) => setMoodInput(e.target.value)}
                  placeholder="How are you feeling right now?"
                  className="w-full p-5 border border-gray-200 bg-white text-gray-900 placeholder-gray-400 rounded-2xl focus:bg-white focus:ring-4 focus:ring-teal-100 focus:border-teal-400 transition-all resize-none text-base shadow-sm leading-relaxed"
                  rows={5}
                />
                <div className="absolute bottom-4 right-4 text-gray-300 pointer-events-none group-focus-within/input:text-teal-400 transition-colors">
                  <BrainCircuit size={20} />
                </div>
              </div>

              <Button 
                  type="submit" 
                  fullWidth 
                  size="lg"
                  disabled={isAnalyzing}
                  className="rounded-xl py-4 shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                 {isAnalyzing ? 'Processing...' : <span className="flex items-center justify-center gap-2 font-semibold">Log Entry <ArrowRight size={18}/></span>}
              </Button>
            </form>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-1 md:col-span-7 lg:col-span-8 flex flex-col gap-6">
            
            {/* Chart Area */}
            <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex-1 min-h-[300px]">
                <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                          Wellness Trend
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">Your emotional journey over the last 7 days</p>
                    </div>
                    <div className="p-2 bg-sky-50 rounded-xl text-sky-600"><TrendingUp size={24}/></div>
                </div>
                <div className="h-64 w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                          <defs>
                              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3}/>
                                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis 
                            dataKey="name" 
                            stroke="#94a3b8" 
                            fontSize={12} 
                            tickLine={false} 
                            axisLine={false} 
                            tickMargin={15} 
                            fontWeight={500}
                          />
                          <YAxis hide domain={[0, 12]} />
                          <Tooltip 
                              contentStyle={{ 
                                borderRadius: '16px', 
                                border: 'none', 
                                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                                padding: '12px 16px',
                                backgroundColor: 'rgba(255, 255, 255, 0.95)'
                              }}
                              itemStyle={{ color: '#0f766e', fontWeight: 600 }}
                              cursor={{ stroke: '#0d9488', strokeWidth: 2, strokeDasharray: '5 5' }}
                          />
                          <Area 
                              type="monotone" 
                              dataKey="score" 
                              stroke="#0d9488" 
                              strokeWidth={4} 
                              fillOpacity={1} 
                              fill="url(#colorScore)" 
                              animationDuration={1500}
                          />
                      </AreaChart>
                    </ResponsiveContainer>
                    {!hasLogs && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-100 shadow-sm text-gray-400 text-sm">
                          Start logging to see your real trends
                        </div>
                      </div>
                    )}
                </div>
            </div>

            {/* Bottom Row Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                {/* Latest Insight */}
                <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-[2rem] shadow-xl text-white flex flex-col justify-between relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <BrainCircuit size={140} />
                    </div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-4 text-indigo-200">
                            <div className="p-1.5 bg-white/10 rounded-lg backdrop-blur-md">
                               <BrainCircuit size={16} />
                            </div>
                            <span className="text-xs font-bold tracking-widest uppercase">AI Insight</span>
                        </div>
                        <p className="text-lg font-medium leading-relaxed opacity-95">
                            {latestLog 
                                ? `"${latestLog.notes}"` 
                                : "Your journey to better mental health starts with a single thought. Log your first mood entry today."}
                        </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2 relative z-10">
                        {latestLog && latestLog.tags.map(tag => (
                            <span key={tag} className="inline-block bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/20 font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Quick Action / CTA */}
                <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col justify-center items-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-amber-50/50 pointer-events-none"></div>
                    <div className="w-16 h-16 bg-gradient-to-tr from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center text-amber-600 mb-5 shadow-sm transform rotate-3">
                        <Moon size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Nightly Reflection</h3>
                    <p className="text-gray-500 text-sm mb-8 leading-relaxed max-w-xs mx-auto">
                       Take a moment to reflect before sleep. Regular assessment helps track anxiety patterns.
                    </p>
                    <Button 
                        variant="outline" 
                        onClick={() => navigate('/assessment')} 
                        fullWidth
                        className="bg-white hover:bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-300"
                    >
                        Start Self-Assessment
                    </Button>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};
