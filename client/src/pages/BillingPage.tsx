import React, { useState, useEffect } from 'react';
import {
  CreditCard,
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
          <h2 className="text-xl font-bold tracking-tight text-white">Subscription & Usage Gating</h2>
          <p className="text-xs text-sf-muted mt-0.5">
            Transparent SaaS plans with multi-agent quota limits, high-resolution video render allocations, and team seats.
          </p>
        </div>

        {/* Interval Switcher */}
        <div className="flex items-center gap-1 bg-sf-surface border border-sf-border p-1 rounded-md self-start">
          <button
            onClick={() => setBillingInterval('monthly')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              billingInterval === 'monthly' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingInterval('yearly')}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors flex items-center gap-1 ${
              billingInterval === 'yearly' ? 'bg-sf-subtle text-white font-semibold' : 'text-sf-dim hover:text-white'
            }`}
          >
            <span>Yearly</span>
            <span className="text-[9px] bg-emerald-500/20 text-emerald-400 font-bold px-1 rounded">Save 20%</span>
          </button>
        </div>
      </div>

      {/* Usage Meters */}
      {usage && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">AI Autonomous Swarm Generations</span>
              <span className="font-mono text-sf-muted">
                {usage.aiGenerations.used} / {usage.aiGenerations.limit}
              </span>
            </div>
            <div className="h-2 bg-sf-subtle rounded-full overflow-hidden border border-sf-border">
              <div
                className="h-full bg-blue-500 rounded-full transition-all"
                style={{ width: `${usage.aiGenerations.percent}%` }}
              ></div>
            </div>
            <span className="text-[11px] text-sf-dim block">
              {usage.aiGenerations.limit - usage.aiGenerations.used} generations remaining in current billing cycle.
            </span>
          </div>

          <div className="bg-sf-surface border border-sf-border rounded-lg p-5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">Connected Social Media Accounts</span>
              <span className="font-mono text-sf-muted">
                {usage.accounts.used} / {usage.accounts.limit} Accounts
              </span>
            </div>
            <div className="h-2 bg-sf-subtle rounded-full overflow-hidden border border-sf-border">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all"
                style={{ width: `${Math.min(100, (usage.accounts.used / usage.accounts.limit) * 100)}%` }}
              ></div>
            </div>
            <span className="text-[11px] text-sf-dim block">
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
              className={`rounded-lg border p-6 flex flex-col justify-between transition-all ${
                isCurrent
                  ? 'bg-sf-surface border-blue-500/60 shadow-xl ring-1 ring-blue-500/20'
                  : 'bg-sf-surface border-sf-border hover:border-sf-border/90'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">{plan.name}</h3>
                  {plan.popular && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/15 text-blue-400 border border-blue-500/30 font-semibold uppercase">
                      Popular
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-white">${price}</span>
                  <span className="text-xs text-sf-dim">/ month</span>
                </div>

                <ul className="space-y-2 pt-2 border-t border-sf-border text-xs text-sf-muted">
                  {plan.features.map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                {isCurrent ? (
                  <button
                    disabled
                    className="w-full py-2 bg-sf-subtle text-emerald-400 border border-emerald-500/30 rounded text-xs font-semibold flex items-center justify-center gap-1 cursor-default"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Current Active Plan</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={upgradingPlanId === plan.id}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-semibold transition-colors shadow-sm"
                  >
                    {upgradingPlanId === plan.id ? 'Processing...' : `Switch to ${plan.name}`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

