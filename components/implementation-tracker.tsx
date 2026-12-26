"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, ListFilter, Printer, RotateCcw } from "lucide-react";
import { implementationPhases, implementationTasks, type Workstream } from "@/data/implementation";
import { documentSlugFromPath } from "@/lib/documents";

const storageKey = "padi-implementation-checklist-v1";
const workstreams: Array<Workstream | "Semua"> = ["Semua", "Korporasi", "Modal", "Risiko", "Organisasi", "Teknologi"];

export function ImplementationTracker() {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);
  const [phase, setPhase] = useState<string>("Semua");
  const [workstream, setWorkstream] = useState<Workstream | "Semua">("Semua");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const validIds = new Set<string>(implementationTasks.map((task) => task.id));
          setCompleted(Object.fromEntries(
            Object.entries(parsed as Record<string, unknown>).filter(([id, value]) => validIds.has(id) && typeof value === "boolean"),
          ) as Record<string, boolean>);
        }
      }
    } catch {
      // A checklist remains usable even when browser storage is unavailable.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(completed));
    } catch {
      // Persistence is optional; no project data leaves the browser.
    }
  }, [completed, hydrated]);

  const completedCount = implementationTasks.filter((task) => completed[task.id]).length;
  const progress = Math.round((completedCount / implementationTasks.length) * 100);

  const filteredTasks = useMemo(() => implementationTasks.filter((task) => {
    const phaseMatches = phase === "Semua" || task.phase === phase;
    const workstreamMatches = workstream === "Semua" || task.workstream === workstream;
    return phaseMatches && workstreamMatches;
  }), [phase, workstream]);

  const reset = () => {
    setCompleted({});
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // No action is required when storage is unavailable.
    }
  };

  return (
    <div className="rounded-[2rem] border border-ink/10 bg-cream p-5 shadow-card md:p-9">
      <div className="flex flex-col gap-7 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-moss">Local Project Checklist</p>
          <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-forest">Lacak kesiapan 90 hari.</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-ink/65">Tanda centang hanya tersimpan di peramban ini. Ini bukan status resmi, laporan audit, atau bukti penyelesaian tanpa dokumen pendukung.</p>
        </div>
        <div className="flex gap-2 no-print">
          <button type="button" onClick={() => window.print()} className="btn btn-primary min-h-11 px-4 text-xs"><Printer className="h-4 w-4" /> Cetak</button>
          <button type="button" onClick={reset} className="btn min-h-11 border border-forest/20 px-4 text-xs text-forest"><RotateCcw className="h-4 w-4" /> Atur ulang</button>
        </div>
      </div>

      <div className="py-7">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-forest">Kemajuan simulasi</span>
          <span className="font-display font-semibold text-forest" aria-live="polite">{completedCount} / {implementationTasks.length} · {progress}%</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist" role="progressbar" aria-label="Kemajuan checklist 90 hari" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="no-print space-y-5 border-y border-ink/10 py-6">
        <div>
          <p className="mb-3 flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-moss"><ListFilter className="h-3.5 w-3.5" /> Fase</p>
          <div className="flex flex-wrap gap-2">
            {[{ id: "Semua", number: "—", title: "Semua fase" }, ...implementationPhases].map((item) => (
              <button key={item.id} type="button" onClick={() => setPhase(item.id)} aria-pressed={phase === item.id} className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-colors ${phase === item.id ? "border-forest bg-forest text-rice" : "border-forest/15 text-forest hover:bg-rice"}`}>
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-moss">Workstream</p>
          <div className="flex flex-wrap gap-2">
            {workstreams.map((item) => (
              <button key={item} type="button" onClick={() => setWorkstream(item)} aria-pressed={workstream === item} className={`min-h-10 rounded-full border px-4 text-xs font-semibold transition-colors ${workstream === item ? "border-moss bg-moss text-rice" : "border-forest/15 text-forest hover:bg-rice"}`}>{item}</button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-ink/65" aria-live="polite">{filteredTasks.length} aktivitas ditampilkan</p>
      <div className="mt-4 space-y-3">
        {filteredTasks.map((task) => {
          const phaseData = implementationPhases.find((item) => item.id === task.phase);
          const isDone = Boolean(completed[task.id]);
          return (
            <label key={task.id} htmlFor={`task-${task.id}`} className={`block cursor-pointer rounded-xl border p-5 transition-all ${isDone ? "border-moss/30 bg-mist/70" : "border-ink/10 bg-rice hover:border-moss/30"}`}>
              <div className="flex gap-4">
                <span className="relative mt-0.5 block h-5 w-5 shrink-0">
                  <input id={`task-${task.id}`} type="checkbox" checked={isDone} onChange={(event) => setCompleted((current) => ({ ...current, [task.id]: event.target.checked }))} className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-forest/30 bg-cream checked:border-forest checked:bg-forest" />
                  <Check className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 text-gold opacity-0 peer-checked:opacity-100" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-[0.6rem] font-bold uppercase tracking-[0.13em] text-moss">{task.id} · {phaseData?.title} · Minggu {task.week}</p>
                      <h4 className={`mt-2 text-base font-semibold leading-6 text-forest ${isDone ? "opacity-60" : ""}`}>{task.title}</h4>
                    </div>
                    <span className="w-fit shrink-0 rounded-full border border-forest/15 px-3 py-1 text-[0.6rem] font-semibold text-forest">{task.workstream}</span>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-ink/65"><strong className="font-semibold text-forest">Pemilik:</strong> {task.owner}</p>
                  <p className="mt-1.5 text-xs leading-6 text-ink/65"><strong className="font-semibold text-forest">Kriteria selesai:</strong> {task.acceptance}</p>
                  <p className="mt-2 text-[0.6rem] leading-5 text-ink/65"><Link href={`/dokumen/${documentSlugFromPath(task.document)}`} className="underline decoration-gold/60 underline-offset-4 hover:text-forest">Rujukan: {task.document}</Link></p>
                </div>
              </div>
            </label>
          );
        })}
      </div>
      {filteredTasks.length === 0 && (
        <div className="mt-4 rounded-xl border border-dashed border-forest/20 p-8 text-center">
          <p className="text-sm text-forest">Tidak ada aktivitas untuk kombinasi filter ini.</p>
          <button type="button" onClick={() => { setPhase("Semua"); setWorkstream("Semua"); }} className="link-arrow mt-3 text-moss">Tampilkan semua</button>
        </div>
      )}
    </div>
  );
}
