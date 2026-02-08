"use client";

import { useEffect, useMemo, useState } from "react";
import type { BirthdayConfig } from "@/app/lib/types";
import { tpl } from "@/app/lib/utils";

const DEFAULT_CONFIG: BirthdayConfig = {
  person: { name: "Bintang", age: 21, version: "2.1" },
  assets: { audioSrc: "/audio/bintang.mp3", portraitSrc: "/portrait-bintang.jpg" },
  copy: {
    phase1: {
      line: "INITIALIZING_ACCESS_PROTOCOL...",
      button: "RUN BINTANG.v2.1 ?",
      footLeft: "SECURE_CHANNEL: ESTABLISHED",
      footRight: "PORT: 21",
    },
    phase2: {
      title: "DECRYPTING_DATA...",
      complete: "DECRYPT_COMPLETE :: UNLOCKING_RENDER_PIPELINE...",
      checksumRunning: "RUN",
      checksumDone: "OK",
      ms: 3600,
    },
    phase3: {
      headerTitle: "SYSTEM_STATUS_LOGS",
      statusPills: ["STATUS: ONLINE", "VER: 2.1"],
      headline: "Happy {AGE} New",
      subheadline: "HAPPY {AGE}ST BIRTHDAY, {NAME}",
      wishes: ['"Semoga tahun ini berjalan lancar..."', '"Enjoy your special branch!"'],
      commitLine: "/* commit: bintang_21st */",
      postLogsTitle: "POST_RUN_LOGS",
      postLogs: ["LOG> ready"],
    },
  },
  interactions: {
    wishPatches: [],
  },
  theme: { bg: "#0a0a0a", green: "#00ff41" },
};

function ensureStringArray(input: unknown, fallback: string[]): string[] {
  if (!Array.isArray(input)) return fallback;
  return input.filter((x) => typeof x === "string") as string[];
}

function ensureStringMatrix(input: unknown, fallback: string[][]): string[][] {
  if (!Array.isArray(input)) return fallback;
  return input.map((row) => (Array.isArray(row) ? row.filter((x) => typeof x === "string") : [])) as string[][];
}

export function useConfig() {
  const [config, setConfig] = useState<BirthdayConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/birthday.config.json", { cache: "no-store" });
        if (!res.ok) return;

        const json = (await res.json()) as Partial<BirthdayConfig>;

        // Normalize arrays so UI won't crash if JSON missing/invalid
        const normalizedPhase3 = {
          ...json.copy?.phase3,
          statusPills: ensureStringArray(
            (json.copy?.phase3 as any)?.statusPills,
            DEFAULT_CONFIG.copy.phase3.statusPills
          ),
          wishes: ensureStringArray(
            (json.copy?.phase3 as any)?.wishes,
            DEFAULT_CONFIG.copy.phase3.wishes
          ),
          postLogs: ensureStringArray(
            (json.copy?.phase3 as any)?.postLogs,
            DEFAULT_CONFIG.copy.phase3.postLogs
          ),
        };

        const normalizedInteractions = {
          ...json.interactions,
          wishPatches: ensureStringMatrix(
            (json.interactions as any)?.wishPatches,
            DEFAULT_CONFIG.interactions?.wishPatches ?? []
          ),
        };

        setConfig({
          ...DEFAULT_CONFIG,
          ...json,
          person: { ...DEFAULT_CONFIG.person, ...(json.person ?? {}) },
          assets: { ...DEFAULT_CONFIG.assets, ...(json.assets ?? {}) },
          theme: { ...DEFAULT_CONFIG.theme, ...(json.theme ?? {}) },

          interactions: {
            ...DEFAULT_CONFIG.interactions,
            ...normalizedInteractions,
          },

          copy: {
            ...DEFAULT_CONFIG.copy,
            ...(json.copy ?? {}),
            phase1: { ...DEFAULT_CONFIG.copy.phase1, ...(json.copy?.phase1 ?? {}) },
            phase2: { ...DEFAULT_CONFIG.copy.phase2, ...(json.copy?.phase2 ?? {}) },
            phase3: { ...DEFAULT_CONFIG.copy.phase3, ...normalizedPhase3 },
          },
        });
      } catch {
        // keep default
      }
    })();
  }, []);

  const vars = useMemo(
    () => ({
      NAME: config.person.name.toUpperCase(),
      AGE: String(config.person.age),
      VER: String(config.person.version),
    }),
    [config.person.age, config.person.name, config.person.version]
  );

  const computed = useMemo(() => {
    return {
      headline: tpl(config.copy.phase3.headline, vars),
      subheadline: tpl(config.copy.phase3.subheadline, vars),
      postLogs: config.copy.phase3.postLogs.map((l) => tpl(l, vars)),
    };
  }, [config.copy.phase3.headline, config.copy.phase3.subheadline, config.copy.phase3.postLogs, vars]);

  // Helper: Phase 3 wishes patcher (fallback ke default wishes)
  const wishesByPatch = useMemo(() => {
    const patches = config.interactions?.wishPatches ?? [];
    return (patchIndex: number) => {
      const selected = patches[patchIndex];
      if (Array.isArray(selected) && selected.length) return selected;
      return config.copy.phase3.wishes;
    };
  }, [config.copy.phase3.wishes, config.interactions?.wishPatches]);

  return { config, vars, computed, wishesByPatch };
}
