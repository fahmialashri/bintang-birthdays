export type BirthdayConfig = {
  person: { name: string; age: number; version: string };
  assets: { audioSrc: string; portraitSrc: string };
  copy: {
    phase1: {
      line: string;
      button: string;
      footLeft: string;
      footRight: string;
    };
    phase2: {
      title: string;
      complete: string;
      checksumRunning: string;
      checksumDone: string;
      ms: number;
    };
    phase3: {
      headerTitle: string;
      statusPills: string[];
      headline: string;
      subheadline: string;
      wishes: string[];
      commitLine: string;
      postLogsTitle: string;
      postLogs: string[];
    };
  };
  interactions?: {
    wishPatches?: string[][];
  };
  theme: { bg: string; green: string };
};

export type Phase = "INITIALIZING_ACCESS" | "DECRYPTING_DATA_STREAM" | "FULL_REVEAL";
