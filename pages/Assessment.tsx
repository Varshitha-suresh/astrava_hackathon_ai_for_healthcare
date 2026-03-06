import React, { useState } from 'react';
import { AssessmentType, RiskLevel, AssessmentResult } from '../types';
import { PHQ9_QUESTIONS, GAD7_QUESTIONS, calculateRisk } from '../constants';
import { Button } from '../components/Button';
import { CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Assessment: React.FC = () => {
  const [step, setStep] = useState<'select' | 'test' | 'result'>('select');
  const [selectedType, setSelectedType] = useState<AssessmentType | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const navigate = useNavigate();

  const questions = selectedType === AssessmentType.PHQ9 ? PHQ9_QUESTIONS : GAD7_QUESTIONS;

  const startTest = (type: AssessmentType) => {
    setSelectedType(type);
    setAnswers(new Array(type === AssessmentType.PHQ9 ? 9 : 7).fill(0));
    setCurrentQuestionIndex(0);
    setStep('test');
  };

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = value;
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishTest(newAnswers);
    }
  };

  const finishTest = (finalAnswers: number[]) => {
    if (!selectedType) return;
    const score = finalAnswers.reduce((a, b) => a + b, 0);
    const risk = calculateRisk(score, selectedType);
    
    setResult({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type: selectedType,
      score,
      riskLevel: risk,
      answers: finalAnswers
    });
    setStep('result');
  };

  const getRecommendation = (risk: RiskLevel) => {
    switch(risk) {
      case RiskLevel.LOW:
        return "You seem to be doing well. Keep maintaining your healthy habits!";
      case RiskLevel.MODERATE:
        return "You are showing some signs of distress. We recommend trying our AI Chatbot or relaxation exercises.";
      case RiskLevel.HIGH:
      case RiskLevel.SEVERE:
        return "Your responses indicate high distress. We strongly recommend connecting with a therapist in Mysore.";
    }
  };

  if (step === 'select') {
    return (
      <div className="max-w-2xl mx-auto py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Self-Assessment</h1>
        <p className="text-center text-gray-600 mb-10">Select a standard assessment to check your mental well-being.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-teal-500 transition-all cursor-pointer shadow-sm hover:shadow-md" onClick={() => startTest(AssessmentType.PHQ9)}>
            <h3 className="text-xl font-bold text-teal-700 mb-2">PHQ-9</h3>
            <p className="text-gray-500 text-sm mb-4">Depression screening tool. Checks for lack of interest, feeling down, and sleep issues.</p>
            <Button variant="outline" fullWidth>Start PHQ-9</Button>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 hover:border-sky-500 transition-all cursor-pointer shadow-sm hover:shadow-md" onClick={() => startTest(AssessmentType.GAD7)}>
            <h3 className="text-xl font-bold text-sky-700 mb-2">GAD-7</h3>
            <p className="text-gray-500 text-sm mb-4">Anxiety screening tool. Checks for nervousness, worrying, and restlessness.</p>
            <Button variant="outline" fullWidth>Start GAD-7</Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'test') {
    return (
      <div className="max-w-2xl mx-auto py-10 px-4">
        <div className="mb-8">
           <div className="h-2 w-full bg-gray-200 rounded-full">
             <div 
               className="h-2 bg-teal-600 rounded-full transition-all duration-300"
               style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
             ></div>
           </div>
           <p className="text-right text-xs text-gray-500 mt-2">Question {currentQuestionIndex + 1} of {questions.length}</p>
        </div>

        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-8 leading-relaxed">
          over the last 2 weeks, how often have you been bothered by: <br/>
          <span className="text-teal-700 mt-2 block">{questions[currentQuestionIndex]}?</span>
        </h2>

        <div className="space-y-3">
          {['Not at all', 'Several days', 'More than half the days', 'Nearly every day'].map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              className="w-full text-left p-4 rounded-lg border border-gray-300 hover:bg-teal-50 hover:border-teal-500 transition-colors text-gray-700 font-medium"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
       <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center">
          {result?.riskLevel === RiskLevel.LOW ? (
            <CheckCircle2 size={64} className="mx-auto text-green-500 mb-4" />
          ) : (
            <AlertTriangle size={64} className="mx-auto text-amber-500 mb-4" />
          )}
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Assessment Complete</h2>
          <p className="text-gray-500 mb-6">Your results for {selectedType}</p>

          <div className="bg-gray-50 p-4 rounded-lg mb-6 inline-block">
             <span className="block text-xs text-gray-400 uppercase tracking-wider">Risk Level</span>
             <span className={`text-xl font-bold ${
               result?.riskLevel === RiskLevel.LOW ? 'text-green-600' :
               result?.riskLevel === RiskLevel.MODERATE ? 'text-amber-600' : 'text-red-600'
             }`}>
               {result?.riskLevel}
             </span>
          </div>

          <p className="text-gray-700 mb-8 max-w-lg mx-auto leading-relaxed">
            {result && getRecommendation(result.riskLevel)}
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
             <Button onClick={() => setStep('select')} variant="outline">Back to Assessments</Button>
             {(result?.riskLevel === RiskLevel.HIGH || result?.riskLevel === RiskLevel.SEVERE) && (
               <Button onClick={() => navigate('/therapists')} className="flex items-center gap-2">
                 Find Help Now <ArrowRight size={16} />
               </Button>
             )}
          </div>
       </div>
    </div>
  );
};