"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
export interface RoleDirectoryItem {
  roleSlug: string;
  roleName: string;
  band: string;
  category: string;
}

interface PseoDirectoryProps {
  roleHubs?: RoleDirectoryItem[];
}

export default function PseoDirectory({ roleHubs = [] }: PseoDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: `All ${roleHubs.length} Roles` },
    { id: "nursing", label: "Nursing & Midwifery" },
    { id: "paramedic", label: "Ambulance & Paramedics" },
    { id: "ahp", label: "AHPs & Pharmacy" },
    { id: "support", label: "Support & HCAs (Bands 2–4)" },
    { id: "leadership", label: "Leadership (Bands 8a–9)" },
  ];

  const filteredRoles = useMemo(() => {
    let result = roleHubs;

    if (activeCategory === "nursing") {
      result = result.filter(
        (r) =>
          r.roleSlug.includes("nurse") ||
          r.roleSlug.includes("midwife") ||
          r.roleSlug.includes("sister") ||
          r.roleSlug.includes("matron") ||
          r.roleSlug.includes("ward-manager") ||
          r.roleSlug.includes("acp") ||
          r.roleSlug.includes("health-visitor")
      );
    } else if (activeCategory === "paramedic") {
      result = result.filter(
        (r) =>
          r.roleSlug.includes("paramedic") ||
          r.roleName.toLowerCase().includes("ambulance") ||
          r.roleName.toLowerCase().includes("emergency")
      );
    } else if (activeCategory === "ahp") {
      result = result.filter(
        (r) =>
          r.roleSlug.includes("physio") ||
          r.roleSlug.includes("radiographer") ||
          r.roleSlug.includes("occupational") ||
          r.roleSlug.includes("pharmacist") ||
          r.roleSlug.includes("psychologist") ||
          r.roleSlug.includes("scientist") ||
          r.roleSlug.includes("dietitian") ||
          r.roleSlug.includes("speech") ||
          r.roleSlug.includes("odp")
      );
    } else if (activeCategory === "support") {
      result = result.filter((r) =>
        ["Band 2", "Band 3", "Band 4"].includes(r.band)
      );
    } else if (activeCategory === "leadership") {
      result = result.filter((r) =>
        ["Band 8a", "Band 8b", "Band 8c", "Band 8d", "Band 9"].includes(r.band)
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (r) =>
          r.roleName.toLowerCase().includes(q) ||
          r.band.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q) ||
          r.roleSlug.toLowerCase().includes(q)
      );
    }

    return result;
  }, [roleHubs, activeCategory, searchQuery]);

  if (roleHubs.length === 0) return null;

  return (
    <section className="space-y-4 pt-6 border-t border-zinc-200/80">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
        <div>
          <h2 className="text-lg font-bold text-zinc-950">
            NHS Job Role &amp; Career Salary Guides ({roleHubs.length} Clinical &amp; Leadership Roles)
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Direct 2026/27 pay scales, hourly rates, London Weighting comparisons, and monthly net take-home by NHS job title (Bands 2 to 9)
          </p>
        </div>
        <Link
          href="/roles/"
          className="text-xs font-semibold text-[#005EB8] hover:underline shrink-0"
        >
          Open Full Job Roles Directory →
        </Link>
      </div>

      {/* Search Input & Category Pills */}
      <div className="space-y-3">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by NHS job role or band (e.g. Nurse, ACP, Midwife, Paramedic, Band 6, Matron)..."
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-900 placeholder:text-zinc-400 shadow-xs focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 font-sans"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs text-zinc-400 hover:text-zinc-600"
            >
              ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-zinc-950 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* National Job Role Pillar Grid */}
      <div className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {filteredRoles.map((role) => (
            <Link
              key={role.roleSlug}
              href={`/roles/${role.roleSlug}/`}
              className="group flex items-center justify-between rounded-lg border border-zinc-200/80 bg-zinc-50/60 px-3 py-2 text-xs hover:border-[#005EB8] hover:bg-white transition-all"
            >
              <span className="truncate pr-2 text-zinc-800 group-hover:text-[#005EB8] font-medium">
                <strong className="font-mono text-zinc-950">
                  {role.band.replace("Band ", "B")}
                </strong>{" "}
                {role.roleName}
              </span>
              <span className="font-mono text-[10px] text-zinc-400 group-hover:text-[#005EB8] shrink-0">
                →
              </span>
            </Link>
          ))}
        </div>
        {filteredRoles.length === 0 && (
          <p className="text-xs text-zinc-500 text-center py-4">
            No matching NHS roles found. Try clearing your filter or search by pay band (e.g. Band 5, Band 7).
          </p>
        )}
      </div>
    </section>
  );
}
