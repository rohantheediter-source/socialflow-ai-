'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#090D16] flex flex-col justify-center items-center p-4 selection:bg-[#00F59B]/20 selection:text-[#00F59B]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#00F59B] to-[#10B981] flex items-center justify-center text-slate-950 font-black text-xl shadow-[0_0_20px_rgba(0,245,155,0.4)]">
              S
            </div>
          </Link>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Reset Workspace Password
          </h2>
          <p className="text-xs text-slate-400">
            Enter your registered email address to receive password reset instructions.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[6px_6px_0px_#00F59B] space-y-5">
          {isSubmitted ? (
            <div className="text-center space-y-3 py-4">
              <div className="w-12 h-12 rounded-xl bg-[#00F59B] text-slate-950 flex items-center justify-center mx-auto border-2 border-black shadow-[2px_2px_0px_#fff]">
                <CheckCircle2 className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-sm font-black text-white uppercase">Reset Link Sent</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">
                If an account exists for <b className="text-white">{email}</b>, we sent password reset instructions to your inbox.
              </p>
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-1.5 text-xs text-[#00F59B] font-black hover:underline pt-2 uppercase"
              >
                <ArrowLeft className="w-3.5 h-3.5 stroke-[3]" />
                <span>Return to Sign In</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-black text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs font-medium rounded-xl bg-slate-950 border-2 border-white/15 pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#00F59B]"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#fff] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
              >
                Send Password Reset Email
              </button>

              <div className="text-center pt-2">
                <Link
                  href="/auth/login"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to login</span>
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

