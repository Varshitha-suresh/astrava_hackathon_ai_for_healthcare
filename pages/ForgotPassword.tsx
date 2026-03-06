import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowLeft, CheckCircle, Mail, Lock, KeyRound } from 'lucide-react';

export const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1500);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate Password Update
    setTimeout(() => {
      setIsLoading(false);
      // Navigate back to login after success (showing alert first)
      alert("Password reset successfully! Please login with your new password.");
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative">
        <Link 
          to="/" 
          className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 flex items-center gap-1 text-sm"
        >
          <ArrowLeft size={16} /> Back
        </Link>

        <div className="pt-12 pb-6 px-8 text-center">
             <div className="mx-auto w-16 h-16 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mb-4">
                <KeyRound size={32} />
             </div>
             <h2 className="text-2xl font-bold text-gray-900">
               Reset Password
             </h2>
             <p className="text-gray-500 text-sm mt-1">
                {step === 1 && "Enter your email to receive a reset code."}
                {step === 2 && "Enter the 4-digit code sent to your email."}
                {step === 3 && "Create a secure new password."}
             </p>
        </div>

        <div className="p-8 pt-2">
            {step === 1 && (
              <form onSubmit={handleSendCode} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 text-gray-400" size={18} />
                      <input 
                          type="email" 
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                </div>
                <Button type="submit" fullWidth disabled={isLoading}>
                    {isLoading ? 'Sending...' : 'Send Reset Code'}
                </Button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyCode} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Verification Code</label>
                    <input 
                        type="text" 
                        required
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="1234"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-teal-500 focus:outline-none text-center text-lg tracking-widest"
                    />
                    <p className="text-xs text-gray-400 text-center mt-2">
                      Did not receive code? <button type="button" className="text-teal-600 hover:underline" onClick={() => setStep(1)}>Resend</button>
                    </p>
                </div>
                <Button type="submit" fullWidth disabled={isLoading}>
                    {isLoading ? 'Verifying...' : 'Verify Code'}
                </Button>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleResetPassword} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                      <input 
                          type="password" 
                          required
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
                      <input 
                          type="password" 
                          required
                          placeholder="••••••••"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                      />
                    </div>
                </div>
                <Button type="submit" fullWidth disabled={isLoading}>
                    {isLoading ? 'Updating...' : 'Reset Password'}
                </Button>
              </form>
            )}
        </div>
      </div>
    </div>
  );
};