
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { Button } from '../components/Button';
import { GraduationCap, ShieldCheck, ArrowLeft, Mail, Lock, Eye, EyeOff, Sparkles, UserCircle2 } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

interface LoginProps {
  initialRole?: UserRole;
}

export const Login: React.FC<LoginProps> = ({ initialRole = UserRole.STUDENT }) => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setRole(initialRole);
    setEmail('');
    setPassword('');
    setError('');
    setIsAnimating(true);
  }, [initialRole]);

  useEffect(() => {
    if (user) {
      if (user.role === UserRole.ADMIN) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
        setError('Please enter all fields');
        return;
    }
    
    // Allow any email/password for dynamic login
    login(email, role);
  };

  const isStudent = role === UserRole.STUDENT;

  // Visual Assets Config
  const visualConfig = {
    STUDENT: {
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Calm nature/yoga vibe
      gradient: "from-teal-600 via-emerald-600 to-teal-800",
      accent: "teal",
      icon: <GraduationCap size={40} className="text-white drop-shadow-lg" />,
      title: "Find Your Balance",
      subtitle: "Your personal AI companion for academic and emotional wellness."
    },
    ADMIN: {
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", // Tech network
      gradient: "from-indigo-600 via-blue-700 to-slate-900",
      accent: "sky",
      icon: <ShieldCheck size={40} className="text-white drop-shadow-lg" />,
      title: "Secure Monitoring",
      subtitle: "Advanced analytics and risk assessment for institutional care."
    }
  };

  const currentVisual = isStudent ? visualConfig.STUDENT : visualConfig.ADMIN;

  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">
      
      {/* Left Side - Immersive Visuals */}
      <div className={`hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-900 transition-all duration-1000 ease-in-out`}>
        {/* Dynamic Background Image with Zoom Effect */}
        <div className="absolute inset-0 overflow-hidden">
            <img 
                src={currentVisual.image}
                alt="Background" 
                className={`absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay transition-transform duration-[10s] ease-linear scale-105 hover:scale-110`}
            />
            {/* Animated Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${currentVisual.gradient} opacity-90 mix-blend-multiply`}></div>
        </div>

        {/* Animated Blobs for depth */}
        <div className="absolute inset-0 opacity-40">
            <div className={`absolute top-1/4 -left-12 w-96 h-96 rounded-full mix-blend-screen filter blur-[80px] animate-blob bg-white/30`}></div>
            <div className={`absolute bottom-1/4 right-0 w-80 h-80 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000 bg-white/20`}></div>
        </div>
        
        {/* Content Container */}
        <div className="relative z-20 flex flex-col justify-between p-16 h-full text-white w-full">
            <Link to="/" className="text-white/80 hover:text-white flex items-center gap-3 transition-colors w-fit group">
                <div className="p-2 rounded-full bg-white/10 backdrop-blur-md group-hover:bg-white/20 transition-all border border-white/10">
                   <ArrowLeft size={20} /> 
                </div>
                <span className="font-medium tracking-wide">Back to Home</span>
            </Link>
            
            <div className="space-y-8 relative">
                {/* Floating Icon */}
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl animate-float mb-4`}>
                    {currentVisual.icon}
                </div>
                
                <div className="space-y-4">
                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase border border-white/30 bg-white/10 backdrop-blur-md text-white shadow-sm`}>
                      <Sparkles size={12} /> {isStudent ? "Student Portal" : "Admin Console"}
                  </div>
                  
                  <h1 className="text-6xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
                      {currentVisual.title}
                  </h1>
                  
                  <p className="text-lg text-blue-50/90 max-w-lg leading-relaxed font-light border-l-2 border-white/30 pl-6">
                      {currentVisual.subtitle}
                  </p>
                </div>
            </div>
            
            <div className="flex items-center justify-between text-sm text-white/50 border-t border-white/10 pt-6">
                <div className="flex gap-6">
                  <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
                  <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
                </div>
                <span>© 2025 MindWELL</span>
            </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative bg-gray-50 bg-dot-pattern">
        
        {/* Mobile Header (Only visible on small screens) */}
        <div className="lg:hidden absolute top-6 left-6 z-10">
             <Link to="/" className="text-gray-500 hover:text-gray-900 flex items-center gap-2 text-sm font-medium p-2 bg-white/50 backdrop-blur rounded-lg">
                <ArrowLeft size={16} /> Back
            </Link>
        </div>

        {/* Form Card */}
        <div className={`w-full max-w-md bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-white relative overflow-hidden transition-all duration-700 transform ${isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            {/* Decorative top sheen */}
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${currentVisual.gradient}`}></div>

            <div className="text-center mb-10">
                 <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-xl transition-transform hover:scale-105 ${isStudent ? 'bg-teal-50 text-teal-600' : 'bg-sky-50 text-sky-600'}`}>
                    <UserCircle2 size={40} strokeWidth={1.5} />
                 </div>
                 <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                   Welcome Back
                 </h2>
                 <p className="text-gray-500 mt-2">
                    Please enter your details to sign in.
                 </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="bg-red-50 text-red-600 text-sm p-4 rounded-2xl border border-red-100 flex items-start gap-3 animate-fade-in shadow-sm">
                        <div className="mt-0.5 w-2 h-2 rounded-full bg-red-500 shrink-0"></div>
                        {error}
                    </div>
                )}
                
                <div className="space-y-2 group">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1 group-focus-within:text-gray-800 transition-colors">
                        {isStudent ? 'Email Address' : 'Username / Email'}
                    </label>
                    <div className="relative transition-all duration-300 transform group-focus-within:scale-[1.01]">
                        <div className="absolute left-5 top-4 text-gray-400 group-focus-within:text-teal-600 transition-colors">
                             <Mail size={20} />
                        </div>
                        <input 
                            type="text" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder={isStudent ? 'student@college.edu' : 'admin@mindwell.com'}
                            className={`w-full pl-14 pr-4 py-4 bg-gray-50 border-2 border-transparent hover:bg-white hover:border-gray-200 text-gray-900 rounded-2xl focus:bg-white focus:outline-none transition-all placeholder:text-gray-300 font-medium shadow-sm ${isStudent ? 'focus:border-teal-500 focus:shadow-teal-100' : 'focus:border-sky-500 focus:shadow-sky-100'}`}
                        />
                    </div>
                </div>

                <div className="space-y-2 group">
                    <div className="flex justify-between items-center ml-1">
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider group-focus-within:text-gray-800 transition-colors">Password</label>
                        <Link to="/forgot-password" className={`text-xs font-bold hover:underline transition-colors ${isStudent ? 'text-teal-600' : 'text-sky-600'}`}>
                            Forgot Password?
                        </Link>
                    </div>
                    <div className="relative transition-all duration-300 transform group-focus-within:scale-[1.01]">
                        <div className="absolute left-5 top-4 text-gray-400 group-focus-within:text-teal-600 transition-colors">
                             <Lock size={20} />
                        </div>
                        <input 
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className={`w-full pl-14 pr-12 py-4 bg-gray-50 border-2 border-transparent hover:bg-white hover:border-gray-200 text-gray-900 rounded-2xl focus:bg-white focus:outline-none transition-all placeholder:text-gray-300 font-medium shadow-sm ${isStudent ? 'focus:border-teal-500 focus:shadow-teal-100' : 'focus:border-sky-500 focus:shadow-sky-100'}`}
                        />
                         <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-5 top-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                <div className="pt-4">
                    <Button 
                    type="submit" 
                    fullWidth 
                    size="lg" 
                    className={`py-4 rounded-2xl text-base font-bold tracking-wide shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] relative overflow-hidden group ${isStudent ? 'bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 shadow-teal-500/30' : 'bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 shadow-sky-500/30'}`}
                    >
                        <span className="relative z-10">Sign In</span>
                        <div className="absolute inset-0 h-full w-full scale-0 rounded-2xl transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></div>
                    </Button>
                </div>
            </form>
            
        </div>
      </div>
    </div>
  );
};
