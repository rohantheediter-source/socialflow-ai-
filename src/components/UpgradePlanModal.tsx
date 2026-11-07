'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { SubscriptionPlanId } from '@/types';
import {
  X,
  Check,
  Zap,
  Sparkles,
  CreditCard,
  ShieldCheck,
  Building,
  User,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface UpgradePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: SubscriptionPlanId;
}

export function UpgradePlanModal({
  isOpen,
  onClose,
  defaultPlan = 'pro',
}: UpgradePlanModalProps) {
  const { subscription, upgradeSubscription } = useSocialPilotStore();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlanId>(defaultPlan);
  const [interval, setInterval] = useState<'monthly' | 'yearly'>('yearly');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [paymentStep, setPaymentStep] = useState<'select' | 'checkout' | 'success'>('select');

  if (!isOpen) return null;

  const plans = [
    {
      id: 'free' as SubscriptionPlanId,
      name: 'Starter Free',
      icon: <User className="w-5 h-5 text-slate-400" />,
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: 'Ideal for individual creators testing out social automation.',
      features: [
        'Up to 2 Connected Accounts',
        '50 AI Studio Generations/mo',
        'Standard 7-Day Content Calendar',
        'Basic Follower Growth Tracking',
        '1 Brand Workspace',
        'Community Forum Support',
      ],
      notIncluded: [
        'AI Video & Reel Retention Analyzer',
        'Multi-Brand Workspaces',
        'Team Member Collaboration & Approvals',
        'Automated PDF Report Exports',
      ],
    },
    {
      id: 'pro' as SubscriptionPlanId,
      name: 'Growth Pro',
      badge: 'Most Popular',
      icon: <Zap className="w-5 h-5 text-[#00F59B]" />,
      monthlyPrice: 499,
      yearlyPrice: 4790, // ~ $399/mo billed annually
      description: 'Built for growth hackers, power creators, and scaling businesses.',
      features: [
        'Up to 5 Connected Accounts',
        '250 AI Studio Generations/mo',
        'Scene-by-Scene Reel & Video Planner',
        'Deep AI Growth Analyzer & Hook Diagnostics',
        '7-Day & 30-Day Guided Growth Roadmaps',
        'Optimal Posting Times Matrix',
        'Up to 3 Brand Workspaces',
        '3 Team Member Seats with Roles',
        'Standard Email & Chat Support',
      ],
      notIncluded: [
        'Agency White-label PDF Reports',
        'Unlimited Brand Workspaces',
      ],
    },
    {
      id: 'agency' as SubscriptionPlanId,
      name: 'Agency Scale',
      badge: 'Best Value',
      icon: <Building className="w-5 h-5 text-purple-400" />,
      monthlyPrice: 999,
      yearlyPrice: 9590, // ~ $799/mo billed annually
      description: 'For digital agencies, management firms, and marketing teams managing multiple brands.',
      features: [
        'Up to 15 Connected Accounts',
        '1,000 AI Studio Generations/mo',
        'Full AI Growth Analyzer & Competitor Radar',
        'Multi-Brand Workspaces (up to 10 brands)',
        'Content Approval Workflows with Reviewer queue',
        '15 Team Member Seats with Granular RBAC',
        'White-labeled Client PDF Reports & Exports',
        'Unified Social Inbox with AI Guardrails',
        'Priority 24/7 Dedicated Support & API SLA',
      ],
      notIncluded: [],
    },
  ];

  const handleProceedToCheckout = () => {
    setPaymentStep('checkout');
  };

  const handleConfirmSubscription = () => {
    setIsProcessing(true);

    // Simulate payment gateway tokenization & subscription setup
    setTimeout(() => {
      upgradeSubscription(selectedPlan, interval);
      setIsProcessing(false);
      setPaymentStep('success');

      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00F59B', '#10B981', '#A855F7', '#FFFFFF'],
        });
      } catch {
        // Confetti fallback
      }

      setTimeout(() => {
        setPaymentStep('select');
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl rounded-2xl bg-[#0F172A] border border-white/[0.12] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-slate-900/60">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#00F59B]" />
            <h3 className="text-base font-semibold text-white">Subscription & Plan Management</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {paymentStep === 'select' && (
            <div className="space-y-6">
              {/* Billing Interval Toggle */}
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="inline-flex items-center p-1 rounded-xl bg-slate-950 border border-white/[0.08]">
                  <button
                    onClick={() => setInterval('monthly')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition ${
                      interval === 'monthly'
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Monthly Billing
                  </button>
                  <button
                    onClick={() => setInterval('yearly')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                      interval === 'yearly'
                        ? 'bg-[#00F59B] text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>Annual Billing</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-900 text-[#00F59B] font-bold">
                      Save 20%
                    </span>
                  </button>
                </div>
              </div>

              {/* Plans Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map((p) => {
                  const isCurrent = subscription.planId === p.id;
                  const isSelected = selectedPlan === p.id;
                  const price =
                    interval === 'monthly'
                      ? p.monthlyPrice
                      : Math.round(p.yearlyPrice / 12);

                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPlan(p.id)}
                      className={`relative flex flex-col justify-between p-5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#101B2E] border-[#00F59B] shadow-[0_0_20px_-5px_rgba(0,245,155,0.2)]'
                          : 'bg-slate-900/40 border-white/[0.08] hover:border-white/[0.15]'
                      }`}
                    >
                      {p.badge && (
                        <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#00F59B] text-slate-950">
                          {p.badge}
                        </div>
                      )}

                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 rounded-xl bg-slate-800/80">{p.icon}</div>
                          {isCurrent && (
                            <span className="text-[11px] font-semibold text-[#00F59B] bg-[#00F59B]/10 px-2 py-0.5 rounded-md border border-[#00F59B]/20">
                              Current Plan
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-bold text-white">{p.name}</h4>
                        <p className="text-xs text-slate-400 mt-1 min-h-[32px]">{p.description}</p>

                        <div className="mt-4 mb-4 flex items-baseline gap-1">
                          <span className="text-3xl font-extrabold text-white">
                            ${price}
                          </span>
                          <span className="text-xs text-slate-400">/month</span>
                          {interval === 'yearly' && p.yearlyPrice > 0 && (
                            <span className="text-[11px] text-slate-500 block ml-1">
                              (${p.yearlyPrice}/yr)
                            </span>
                          )}
                        </div>

                        <div className="space-y-2 border-t border-white/[0.08] pt-4 text-xs text-slate-300">
                          {p.features.map((feat, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#00F59B] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                          {p.notIncluded.map((feat, i) => (
                            <div key={i} className="flex items-start gap-2 text-slate-500 line-through">
                              <X className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-600" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPlan(p.id);
                          handleProceedToCheckout();
                        }}
                        className={`w-full mt-6 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90'
                            : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                        }`}
                      >
                        <span>{isCurrent ? 'Modify Plan' : `Select ${p.name}`}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {paymentStep === 'checkout' && (
            <div className="max-w-lg mx-auto space-y-5 py-4">
              <div className="text-center">
                <h4 className="text-lg font-bold text-white">Confirm Subscription Upgrade</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Ready for Stripe Checkout or custom payment gateway webhook integration.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-white/[0.08] space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">Selected Plan</span>
                  <span className="text-white font-bold capitalize">{selectedPlan} Plan</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300 font-medium">Billing Frequency</span>
                  <span className="text-slate-300 capitalize">{interval}</span>
                </div>
                <div className="border-t border-white/[0.08] pt-3 flex justify-between text-base">
                  <span className="text-white font-bold">Total Due Today</span>
                  <span className="text-[#00F59B] font-extrabold">
                    $
                    {selectedPlan === 'free'
                      ? 0
                      : interval === 'monthly'
                      ? selectedPlan === 'pro'
                        ? 499
                        : 999
                      : selectedPlan === 'pro'
                      ? 4790
                      : 9590}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/[0.06] text-xs text-slate-400 space-y-2">
                <div className="flex items-center gap-2 text-slate-300 font-medium">
                  <ShieldCheck className="w-4 h-4 text-[#00F59B]" />
                  <span>Transparent SaaS Billing Infrastructure</span>
                </div>
                <p>
                  In live production, this dispatches a secure Stripe Checkout Session ID configured via <code>STRIPE_SECRET_KEY</code> and listens for <code>customer.subscription.updated</code> webhooks.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentStep('select')}
                  className="w-1/2 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleConfirmSubscription}
                  className="w-1/2 py-2.5 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isProcessing ? (
                    <span>Processing securely...</span>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Confirm & Activate</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#00F59B]/20 text-[#00F59B] border border-[#00F59B]/40 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white">Plan Activated Successfully!</h4>
              <p className="text-xs text-slate-400">
                Your workspace quotas, connected accounts, and AI generation limits have been updated.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

