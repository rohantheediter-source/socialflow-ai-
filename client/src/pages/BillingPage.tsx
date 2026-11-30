import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { ApiClient } from '../api/client';

export const BillingPage: React.FC = () => {
  const [billingData, setBillingData] = useState<any>(null);
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'yearly'>('monthly');
  const [upgradingPlanId, setUpgradingPlanId] = useState<string | null>(null);

  useEffect(() => {
    loadBilling();
  }, []);

  const loadBilling = async () => {
    try {
      const data = await ApiClient.getBilling();
      setBillingData(data);
      if (data.subscription) {
        setBillingInterval(data.subscription.billingInterval || 'monthly');
      }
    } catch (err) {
      console.error('Failed to load billing:', err);
    }
  };

  const handleUpgrade = async (planId: string) => {
    try {
      setUpgradingPlanId(planId);
      await ApiClient.upgradePlan({ planId, billingInterval });
      await loadBilling();
      alert(`Subscription successfully changed to ${planId.toUpperCase()}!`);
    } catch (err: any) {
      alert(err.message || 'Upgrade failed');
    } finally {
      setUpgradingPlanId(null);
    }
  };

  const currentPlanId = billingData?.subscription?.planId || 'pro';
  const plans = billingData?.availablePlans || [];
  const usage = billingData?.usage;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Subscription & Quota Management</h2>
          <p className="text-xs text-secondary-slate mt-1">
            Predictable SaaS plans with multi-agent quotas, high-resolution video render allocations, and team seats.
          </p>
        </div>

        {/* Interval Switcher */}
        <div className="flex items-center gap-1 bg-[#101827] border border-[#1F2E47] p-1 rounded-xl self-start">
          <button
            onClick={() => setBillingInterval('monthly')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              billingInterval === 'monthly'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                : 'text-secondary-slate hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingInterval('yearly')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              billingInterval === 'yearly'
                ? 'bg-gradient-to-r from-primary-blue to-accent-purple text-white shadow-sm'
                : 'text-secondary-slate hover:text-white'
            }`}
          >
            <span>Yearly</span>
            <span className="text-[9px] bg-highlight-cyan/20 text-highlight-cyan font-bold px-1.5 py-0.5 rounded-md">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Usage Meters */}
      {usage && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-[#1F2E47] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-highlight-cyan" />
                AI Autonomous Swarm Generations
              </span>
              <span className="font-mono text-highlight-cyan font-bold">
                {usage.aiGenerations.used} / {usage.aiGenerations.limit}
              </span>
            </div>
            <div className="h-2 bg-[#101827] rounded-full overflow-hidden border border-[#1F2E47]">
              <div
                className="h-full bg-gradient-to-r from-primary-blue to-accent-purple rounded-full transition-all"
                style={{ width: `${usage.aiGenerations.percent}%` }}
              ></div>
            </div>
            <span className="text-[11px] text-secondary-slate block">
              {usage.aiGenerations.limit - usage.aiGenerations.used} generations remaining in current billing cycle.
            </span>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-[#1F2E47] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary-blue" />
                Connected Social Media Accounts
              </span>
              <span className="font-mono text-primary-blue font-bold">
                {usage.accounts.used} / {usage.accounts.limit} Accounts
              </span>
            </div>
            <div className="h-2 bg-[#101827] rounded-full overflow-hidden border border-[#1F2E47]">
              <div
                className="h-full bg-gradient-to-r from-primary-blue to-highlight-cyan rounded-full transition-all"
                style={{ width: `${Math.min(100, (usage.accounts.used / usage.accounts.limit) * 100)}%` }}
              ></div>
            </div>
            <span className="text-[11px] text-secondary-slate block">
              Cross-platform OAuth 2.0 active (Instagram, YouTube, LinkedIn, X, Facebook).
            </span>
          </div>
        </div>
      )}

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((plan: any) => {
          const isCurrent = currentPlanId === plan.id;
          const price = billingInterval === 'yearly' ? Math.round(plan.priceYearly / 12) : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                isCurrent
                  ? 'glass-card border-primary-blue shadow-glow-blue ring-1 ring-primary-blue/50 bg-gradient-to-b from-[#151F30] to-[#101827]'
                  : 'glass-card border-[#1F2E47] hover:border-[#1F2E47]/90'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white capitalize">{plan.name}</h3>
                  {isCurrent && (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-highlight-cyan/15 text-highlight-cyan border border-highlight-cyan/30">
                      CURRENT PLAN
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white tracking-tight">${price}</span>
                    <span className="text-xs text-secondary-slate">/month</span>
                  </div>
                  {billingInterval === 'yearly' && (
                    <span className="text-[10px] text-highlight-cyan font-mono block mt-0.5">Billed annually (${plan.priceYearly}/yr)</span>
                  )}
                </div>

                <ul className="space-y-2.5 pt-2 border-t border-[#1F2E47] text-xs text-secondary-slate">
                  {plan.features?.map((f: string, i: number) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-highlight-cyan flex-shrink-0 mt-0.5" />
                      <span className="text-primary-text">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => handleUpgrade(plan.id)}
                  disabled={isCurrent || upgradingPlanId === plan.id}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isCurrent
                      ? 'bg-[#101827] text-secondary-slate cursor-default border border-[#1F2E47]'
                      : 'btn-primary'
                  }`}
                >
                  {isCurrent
                    ? 'Active Plan'
                    : upgradingPlanId === plan.id
                    ? 'Processing...'
                    : `Switch to ${plan.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
