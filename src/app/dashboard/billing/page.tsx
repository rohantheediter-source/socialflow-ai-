'use client';

import React, { useState } from 'react';
import { useSocialPilotStore } from '@/lib/store';
import { UpgradePlanModal } from '@/components/UpgradePlanModal';
import {
  CreditCard,
  Zap,
  Sparkles,
  Check,
  ShieldCheck,
  ArrowRight,
  Download,
  Building,
  User,
  Clock,
  Layers
} from 'lucide-react';

export default function BillingPage() {
  const { subscription } = useSocialPilotStore();
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  const usagePercent = {
    accounts: Math.min(100, Math.round((subscription.usage.accountsConnected / subscription.usage.accountsLimit) * 100)),
    ai: Math.min(100, Math.round((subscription.usage.aiGenerationsUsed / subscription.usage.aiGenerationsLimit) * 100)),
    brands: Math.min(100, Math.round((subscription.usage.brandsCount / subscription.usage.brandsLimit) * 100)),
    team: Math.min(100, Math.round((subscription.usage.teamMembersCount / subscription.usage.teamMembersLimit) * 100)),
  };

  const invoiceHistory = [
    { id: 'INV-2026-004', date: 'Oct 15, 2026', amount: '$948.00', status: 'Paid', plan: 'Agency Scale (Annual)' },
    { id: 'INV-2025-003', date: 'Oct 15, 2025', amount: '$948.00', status: 'Paid', plan: 'Agency Scale (Annual)' },
    { id: 'INV-2025-002', date: 'Aug 10, 2025', amount: '$29.00', status: 'Paid', plan: 'Growth Pro (Monthly)' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Subscription & Usage Quotas
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#00F59B]/15 text-[#00F59B] border border-[#00F59B]/30">
              Active Plan
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your plan tier, monitor resource consumption, and inspect payment gateway infrastructure.
          </p>
        </div>

        <button
          onClick={() => setIsUpgradeModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#00F59B] text-slate-950 hover:bg-[#00F59B]/90 shadow-[0_0_15px_rgba(0,245,155,0.3)] transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Change Plan Tier</span>
        </button>
      </div>

      {/* Current Active Plan Overview Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#101E2F] via-[#0E1A29] to-[#0A1220] border border-[#00F59B]/30 shadow-[0_0_25px_-5px_rgba(0,245,155,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#00F59B]/20 text-[#00F59B]">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-semibold">Current Active Plan</span>
              <h3 className="text-xl font-extrabold text-white">{subscription.planName}</h3>
            </div>
          </div>
          <p className="text-xs text-slate-300">
            Billing Frequency: <b className="capitalize text-white">{subscription.billingInterval}</b> • Renews on{' '}
            <b className="text-[#00F59B]">{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</b>
          </p>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-white">
            ${subscription.billingInterval === 'monthly' ? subscription.priceMonthly : Math.round(subscription.priceYearly / 12)}
          </span>
          <span className="text-xs text-slate-400 font-medium">/ month</span>
        </div>
      </div>

      {/* Resource Consumption Meters */}
      <div className="rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Resource Consumption & Quotas</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Current usage tracked across all workspaces and connected platforms.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Accounts */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.06] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Connected Accounts</span>
              <span className="text-white font-mono font-bold">
                {subscription.usage.accountsConnected} / {subscription.usage.accountsLimit}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#00F59B] rounded-full transition-all"
                style={{ width: `${usagePercent.accounts}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 block">
              {subscription.usage.accountsLimit - subscription.usage.accountsConnected} slots remaining
            </span>
          </div>

          {/* AI Generations */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.06] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">AI Studio Generations</span>
              <span className="text-white font-mono font-bold">
                {subscription.usage.aiGenerationsUsed} / {subscription.usage.aiGenerationsLimit}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-cyan-400 rounded-full transition-all"
                style={{ width: `${usagePercent.ai}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 block">
              Resets at beginning of billing cycle
            </span>
          </div>

          {/* Brands */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.06] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Brand Workspaces</span>
              <span className="text-white font-mono font-bold">
                {subscription.usage.brandsCount} / {subscription.usage.brandsLimit}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-purple-400 rounded-full transition-all"
                style={{ width: `${usagePercent.brands}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 block">
              {subscription.usage.brandsLimit - subscription.usage.brandsCount} brands available
            </span>
          </div>

          {/* Team Members */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-white/[0.06] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-medium">Team Member Seats</span>
              <span className="text-white font-mono font-bold">
                {subscription.usage.teamMembersCount} / {subscription.usage.teamMembersLimit}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all"
                style={{ width: `${usagePercent.team}%` }}
              />
            </div>
            <span className="text-[10px] text-slate-500 block">
              {subscription.usage.teamMembersLimit - subscription.usage.teamMembersCount} seats available
            </span>
          </div>
        </div>
      </div>

      {/* Payment Gateway & Invoicing Infrastructure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stripe Gateway Status (6 cols) */}
        <div className="lg:col-span-6 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#00F59B]" />
            <h3 className="text-base font-bold text-white">Payment Gateway Integration Architecture</h3>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <p>
              SocialPilot AI is structured for direct <b>Stripe Billing & Invoicing</b>. Sensitive card details are handled via Stripe Elements on secure PCI-compliant infrastructure.
            </p>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/[0.06] space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Stripe Customer ID:</span>
                <span className="text-slate-200">cus_98Axf42018a</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Subscription ID:</span>
                <span className="text-slate-200">sub_180fa49x991</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Webhook Status:</span>
                <span className="text-emerald-400">Listening (invoice.paid)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Invoice Receipts (6 cols) */}
        <div className="lg:col-span-6 rounded-2xl bg-[#0F172A]/90 border border-white/[0.08] p-6 space-y-4">
          <h3 className="text-base font-bold text-white">Billing History & Invoices</h3>

          <div className="divide-y divide-white/[0.04] text-xs">
            {invoiceHistory.map((inv) => (
              <div key={inv.id} className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white block">{inv.id}</span>
                  <span className="text-[11px] text-slate-400">{inv.date} • {inv.plan}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-white">{inv.amount}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-[#00F59B]/10 text-[#00F59B]">
                    {inv.status}
                  </span>
                  <button
                    onClick={() => window.print()}
                    className="p-1 text-slate-400 hover:text-white transition"
                    title="Download receipt"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upgrade Plan Modal */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
      />
    </div>
  );
}

