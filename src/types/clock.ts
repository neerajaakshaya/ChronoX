export type ThemeMode = 'dark' | 'light';

export type ToolStatus = 'Ready' | 'Running' | 'Paused' | 'Done';

export type AlertKind = 'timer' | 'alarm' | 'info';

export interface AlertState {
  title: string;
  message: string;
  kind: AlertKind;
}

export interface WorldZone {
  city: string;
  country: string;
  timeZone: string;
  fallbackAbbr: string;
}
