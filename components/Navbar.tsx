"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { LanguageSelector } from "./LanguageSelector";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-border-subtle shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/" title="NetPayScale UK — 2026/27 NHS Pay & Pension Calculator" aria-label="NetPayScale UK — 2026/27 NHS Pay & Pension Calculator" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-11 items-center justify-center rounded bg-nhs-blue text-white shadow-xs group-hover:scale-105 transition-transform duration-150">
              <span className="font-extrabold text-sm tracking-tight">NPS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg text-text-ink tracking-tight font-bold">
                {t("siteTitle", "NetPayScale UK")}
              </span>
              <span className="text-[10px] text-text-muted hidden sm:inline leading-none">
                {t("circularTitle", "Independent 2026/27 AfC Model")}
              </span>
            </div>
          </Link>
          <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-full bg-surface-muted font-medium text-xs text-text-muted border border-border-subtle">
            2026/27 AfC
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 whitespace-nowrap">
          <Link
            href="/"
            className="px-3 py-1.5 transition-all duration-150 bg-nhs-blue text-white font-semibold text-sm rounded-lg shadow-xs active:scale-95 whitespace-nowrap"
          >
            {t("payCalculator", "Pay Calculator")}
          </Link>
          <Link
            href="/bands/band-5/"
            className="px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("bandHubs", "Band 5–9 Hubs")}
          </Link>
          <Link
            href="/roles/"
            className="px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            Job Roles
          </Link>
          <Link
            href="/hourly-rate-calculator/"
            className="px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            Hourly Rates
          </Link>
          <Link
            href="/part-time-pay-calculator/"
            className="hidden xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            Part-Time
          </Link>
          <Link
            href="/scotland-pay-calculator/"
            className="hidden 2xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            Scotland
          </Link>
          <Link
            href="/pension-calculator/"
            className="px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("pension", "Pension")}
          </Link>
          <Link
            href="/maternity-pay-calculator/"
            className="px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("maternityPay", "Maternity Pay")}
          </Link>
          <Link
            href="/annual-leave-calculator/"
            className="hidden xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("annualLeave", "Annual Leave")}
          </Link>
          <Link
            href="/bank-shift-calculator/"
            className="px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("bankShift", "Bank & Overtime")}
          </Link>
          <Link
            href="/unsocial-hours-calculator/"
            className="hidden 2xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            Unsocial Hours
          </Link>
          <Link
            href="/sick-pay-calculator/"
            className="hidden 2xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("sickPay", "Sick Pay")}
          </Link>
          <Link
            href="/pay-rise-backpay-calculator/"
            className="hidden 2xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-text-muted hover:text-text-ink hover:bg-surface-muted transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            {t("backPay", "Back Pay")}
          </Link>
          <Link
            href="/agency-vs-bank-calculator/"
            className="hidden xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-amber-700 hover:text-amber-900 hover:bg-amber-50 font-medium transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            Bank vs Agency
          </Link>
          <Link
            href="/nhs-on-costs-calculator/"
            className="hidden 2xl:inline-block px-2.5 py-1.5 rounded-lg text-sm text-nhs-blue hover:bg-blue-50 font-medium transition-all duration-150 active:scale-95 whitespace-nowrap"
          >
            On-Costs
          </Link>
        </nav>

        {/* Right Metadata & Language Selector */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector variant="header" />

          <div className="hidden md:flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-surface-muted text-xs text-text-body border border-border-subtle font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-cash-emerald pulse-glow-dot" />
            <span className="whitespace-nowrap font-sans font-medium text-text-ink">{t("taxYearLabel", "Tax Year 2026/27")}</span>
            <span className="text-zinc-300">•</span>
            <span className="whitespace-nowrap text-text-muted">{t("ukWide", "UK Wide")}</span>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            aria-label="Toggle Navigation Menu"
            className="lg:hidden w-9 h-9 rounded-lg bg-surface-muted flex items-center justify-center text-text-ink hover:bg-zinc-200 active:scale-90 transition-all duration-150"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border-subtle bg-white px-4 py-3 space-y-2 shadow-lg transition-all duration-200">
          <LanguageSelector variant="mobile" />

          <Link
            className="block px-3 py-2 rounded-lg bg-nhs-blue text-white font-semibold text-sm"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            2026/27 NHS Salary Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/bands/band-5/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Band 2–9 Salary Hubs
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/roles/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Job Roles &amp; Career Pay Directory (41 Roles)
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/hourly-rate-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Hourly Pay Rates 2026/27 Master Chart
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/part-time-pay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Part-Time &amp; Pro-Rata Pay Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/scotland-pay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Scotland 35-Hour Week &amp; S1257L Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/wales-pay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Wales 36.5-Hour Week Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/pension-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Pension Calculator (2015 CARE Scheme)
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/sick-pay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Sick Pay &amp; Half-Pay Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/maternity-pay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Maternity Pay Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/annual-leave-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Annual Leave &amp; Bank Holiday Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/bank-shift-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Bank Shift &amp; Overtime Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-amber-900 bg-amber-50 hover:bg-amber-100 font-semibold text-sm flex items-center justify-between"
            href="/agency-vs-bank-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>NHS Bank vs. Agency vs. Substantive</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-600 text-white font-bold">New</span>
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/unsocial-hours-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Unsocial Hours &amp; Night Pay Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/pay-rise-backpay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS 3.3% Pay Rise &amp; Back-Pay Arrears Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/promotion-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Band Promotion Pay Comparator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/redundancy-pay-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            NHS Redundancy &amp; MARS Severance Calculator
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/international/"
            onClick={() => setMobileMenuOpen(false)}
          >
            International Recruits &amp; Visa Pay Guide
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-text-body hover:bg-surface-muted font-medium text-sm"
            href="/trusts/"
            onClick={() => setMobileMenuOpen(false)}
          >
            Top 50 NHS Trusts &amp; Hospitals Directory
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-nhs-blue bg-blue-50 hover:bg-blue-100 font-semibold text-sm flex items-center justify-between"
            href="/nhs-on-costs-calculator/"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>NHS Salary On-Costs Calculator</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-nhs-blue text-white font-bold">2026/27</span>
          </Link>
          <Link
            className="block px-3 py-2 rounded-lg text-emerald-800 bg-emerald-50 hover:bg-emerald-100 font-semibold text-sm flex items-center justify-between"
            href="/embed/"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span>Embed Free Calculator Widget</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold">1-Click</span>
          </Link>
          <div className="pt-2 border-t border-border-subtle flex items-center justify-between text-xs font-mono text-text-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cash-emerald pulse-glow-dot" />
              2026/27 AfC (+3.3%)
            </span>
            <span>Annex 2 &amp; 3</span>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

