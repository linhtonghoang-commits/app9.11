
export enum AppStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error'
}

export interface HistoryItem {
  id: string;
  fileName: string;
  timestamp: number;
  rawOutput: string;
  activePreset: string;
}

export interface ReportData {
  stats: {
    total: number;
  };
  rating: 'Tốt' | 'Đạt' | 'Cần cải thiện';
  comment: string;
  detailed_insights: {
    strengths: string;
    weaknesses: string;
    pedagogical_advice: string;
  };
}

export interface ParsedData {
  markedText: string;
  tableRows: string[][];
  reportData: ReportData | null;
}

export interface FileData {
  base64: string;
  mimeType: string;
  name: string;
}

export type PresetId = 'ocr' | 'spellcheck' | 'rewrite' | 'summary';

export interface Preset {
  id: PresetId;
  label: string;
  icon: JSX.Element;
  prompt: string;
}
