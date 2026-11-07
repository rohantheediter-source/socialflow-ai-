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
    { id: 'INV-2026-004', date: 'Oct 15, 2026', amount: '$9,590.00', status: 'Paid', plan: 'Agency Scale (Annual)' },
    { id: 'INV-2025-003', date: 'Oct 15, 2025', amount: '$9,590.00', status: 'Paid', plan: 'Agency Scale (Annual)' },
    { id: 'INV-2025-002', date: 'Aug 10, 2025', amount: '$499.00', status: 'Paid', plan: 'Growth Pro (Monthly)' },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Plans & Billing
            </h1>
            <span className="px-3 py-1 rounded-lg text-xs font-black uppercase bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff]">
              Transparent Pricing
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
            Manage your plan, check your monthly limits, and see past invoices.
          </p>
        </div>

        <button
          onClick={() => setIsUpgradeModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black bg-[#00F59B] text-slate-950 border-2 border-black shadow-[3px_3px_0px_#ffffff] hover:shadow-[4px_4px_0px_#ffffff] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
        >
          <Sparkles className="w-4 h-4 stroke-[2.5]" />
          <span>Change Plan Tier</span>
        </button>
      </div>

      {/* Current Active Plan Overview Card */}
      <div className="p-6 rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#00F59B] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#00F59B] text-slate-950 border-2 border-black shadow-[2px_2px_0px_#fff] flex items-center justify-center font-black">
              <Zap className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-black">Your Current Plan</span>
              <h3 className="text-2xl font-black text-white">{subscription.planName}</h3>
            </div>
          </div>
          <p className="text-xs text-slate-300 font-medium">
            Billed: <b className="capitalize text-white">{subscription.billingInterval}</b> • Renews on{' '}
            <b className="text-[#00F59B]">{new Date(subscription.currentPeriodEnd).toLocaleDateString()}</b>
          </p>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-black text-white">
            ${subscription.billingInterval === 'monthly' ? subscription.priceMonthly : Math.round(subscription.priceYearly / 12)}
          </span>
          <span className="text-xs text-slate-400 font-bold">/ month</span>
        </div>
      </div>

      {/* Resource Consumption Meters */}
      <div className="rounded-2xl bg-[#0F172A] border-2 border-white/20 shadow-[5px_5px_0px_#1E293B] p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b-2 border-white/10">
          <div>
            <h3 className="text-base font-black text-white">Your Monthly Limits</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Clear breakdown of your account usage. No surprise overage charges.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Accounts */}
          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Connected Accounts</span>
              <span className="text-[#00F59B] font-mono font-black">
                {subscription.usage.accountsConnected} / {subscription.usage.accountsLimit}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
              <div
                className="h-full bg-[#00F59B] rounded-full transition-all"
                style={{ width: `${usagePercent.accounts}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 block font-medium">
              {subscription.usage.accountsLimit - subscription.usage.accountsConnected} channels available
            </span>
          </div>

          {/* AI Generations */}
          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">AI Post Generations</span>
              <span className="text-sky-400 font-mono font-black">
                {subscription.usage.aiGenerationsUsed} / {subscription.usage.aiGenerationsLimit}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
              <div
                className="h-full bg-sky-400 rounded-full transition-all"
                style={{ width: `${usagePercent.ai}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 block font-medium">
              Resets every 30 days
            </span>
          </div>

          {/* Brands */}
          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Brand Workspaces</span>
              <span className="text-purple-400 font-mono font-black">
                {subscription.usage.brandsCount} / {subscription.usage.brandsLimit}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
              <div
                className="h-full bg-purple-400 rounded-full transition-all"
                style={{ width: `${usagePercent.brands}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 block font-medium">
              {subscription.usage.brandsLimit - subscription.usage.brandsCount} brands remaining
            </span>
          </div>

          {/* Team Members */}
          <div className="p-4 rounded-xl bg-slate-950 border-2 border-white/10 space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Team Seats</span>
              <span className="text-amber-400 font-mono font-black">
                {subscription.usage.teamMembersCount} / {subscription.usage.teamMembersLimit}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-900 border border-white/10 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all"
                style={{ width: `${usagePercent.team}%` }}
              />
            </div>
            <span className="text-[11px] text-slate-400 block font-medium">
              {subscription.usage.teamMembersLimit - subscription.usage.teamMembersCount} seats remaining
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

