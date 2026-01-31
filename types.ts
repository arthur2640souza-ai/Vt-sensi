
export enum SensiStyle {
  BALANCED = 'Balanceada',
  MORE_HEADSHOT = 'Mais capa',
  MORE_CONTROL = 'Mais controle',
  VERY_FAST = 'Muito rápida'
}

export enum DevicePower {
  WEAK = 'Fraco',
  MEDIUM = 'Médio',
  STRONG = 'Forte'
}

export interface SensitivityValues {
  geral: number;
  pontoVermelho: number;
  mira2x: number;
  mira4x: number;
  awm: number;
  olhadinha: number;
}

export interface DPIValues {
  primary: number;
  control: number;
  speed: number;
}

export interface CycleValues {
  cycles: number;
  mode: string;
  preference: string;
}

export interface SensiConfig {
  id: string;
  name: string;
  style: SensiStyle;
  values: SensitivityValues;
  timestamp: number;
  isFavorite?: boolean;
}

export interface ProPlayer {
  name: string;
}
