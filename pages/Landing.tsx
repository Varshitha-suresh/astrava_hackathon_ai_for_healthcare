import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { BrainCircuit, GraduationCap, ShieldCheck, HeartPulse } from 'lucide-react';
import { useAuth } from '../App';
import { UserRole } from '../types';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (user.role === UserRole.ADMIN) navigate('/admin');
      else navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-sky-50 flex flex-col">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-100 p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <BrainCircuit className="text-teal-600" size={32} />
            <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent">
              MindWELL
            </span>
          </div>
          <div className="flex gap-4">
             <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate('/login/admin')}
              >
                Admin Portal
              </Button>
             <Button 
                onClick={() => navigate('/login/student')}
              >
                Student Login
              </Button>
          </div>
        </div>
      </nav>

      <div className="flex-1 flex flex-col justify-center items-center px-4 py-20 text-center max-w-4xl mx-auto">
         <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-sm font-medium">
            <HeartPulse size={16} /> AI-Powered Mental Wellness
         </div>
         <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
           Your Companion for <br/>
           <span className="text-teal-600">Emotional Resilience</span>
         </h1>
         <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
           A comprehensive platform for student mental health assessment, tracking, and support. 
           Connect with AI companions, track your mood, and find professional help when you need it.
         </p>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-lg">
            <Link 
              to="/login/student"
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-teal-500 cursor-pointer transition-all hover:shadow-xl group text-left flex flex-col items-center text-center"
            >
               <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap size={24} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">I am a Student</h3>
               <p className="text-gray-500 text-sm">Access self-assessments, AI chat, and wellness tools.</p>
               <div className="mt-4 text-teal-600 font-medium text-sm group-hover:underline">Login as Student →</div>
            </Link>

            <Link 
              to="/login/admin"
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-sky-500 cursor-pointer transition-all hover:shadow-xl group text-left flex flex-col items-center text-center"
            >
               <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-600 mb-4 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={24} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">I am an Admin</h3>
               <p className="text-gray-500 text-sm">Monitor student risk levels and manage alerts.</p>
               <div className="mt-4 text-sky-600 font-medium text-sm group-hover:underline">Login as Admin →</div>
            </Link>
         </div>
      </div>
      
      <footer className="py-6 text-center text-gray-400 text-sm">
        © 2025 MindWELL. AI-Powered Insights for Mental Wellness.
      </footer>
    </div>
  );
};