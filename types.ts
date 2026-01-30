export interface SchoolData {
  name: string;
  entry: number;
  sim1: number;
  sim2: number;
  exit: number;
  absDiff: number;
  gainPercent: number; // Agora estritamente: (Saída - Entrada) / Entrada
  internalOscillation?: number; // Nova métrica: (Sim2 - Sim1) / Sim1
  status: string;
  isCritical?: boolean; // Based on 'Queda de Desempenho' or 'Indice Base Baixo'
}

export enum EvolutionStatus {
  CRITICAL = 'Alerta Crítico',
  STABLE = 'Estabilidade',
  SOLID = 'Avanço Sólido',
  EXCELLENCE = 'Intervenção de Excelência',
}

export interface DashboardMetrics {
  totalSchools: number;
  avgGain: number;
  criticalCount: number;
  excellenceCount: number;
  negativeOscillationCount: number;
}