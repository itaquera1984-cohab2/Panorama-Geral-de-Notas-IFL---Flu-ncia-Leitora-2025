import { SchoolData, EvolutionStatus } from './types';

// Helper function to enforce the new classification logic strictly
const calculateStatus = (exitScore: number, gainPercent: number): EvolutionStatus => {
  // 1. Priority Rule: Critical Alert if Exit Score is <= 5.9
  if (exitScore <= 5.9) {
    return EvolutionStatus.CRITICAL;
  }

  // 2. Evolution Rules for schools with Exit Score > 5.9
  if (gainPercent > 45) {
    return EvolutionStatus.EXCELLENCE;
  }
  
  if (gainPercent >= 25) {
    return EvolutionStatus.SOLID;
  }
  
  // Rule: < 25% is Stability (Estabilidade)
  return EvolutionStatus.STABLE;
};

// Raw data entries. 
// Note: 'status' field in RAW_ENTRIES is ignored/overwritten by the calculation below to ensure consistency.
const RAW_ENTRIES = [
  { name: 'PAULO FREIRE', entry: 7.2, sim1: 7.7, sim2: 7.67, exit: 8.5, isCritical: false },
  { name: 'ARANTES VASQUES', entry: 6.2, sim1: 6.6, sim2: 7.48, exit: 8.3, isCritical: false },
  { name: 'DULCE PEDROSA', entry: 5.4, sim1: 6.4, sim2: 7.90, exit: 9.4, isCritical: false },
  { name: 'ÂNGELO PAZ', entry: 5.9, sim1: 6.3, sim2: 6.58, exit: 7.8, isCritical: false },
  { name: 'JOAQUIM PEREIRA', entry: 5.3, sim1: 6.2, sim2: 6.63, exit: 8.2, isCritical: false },
  { name: 'FELIX ADIB', entry: 6.1, sim1: 6.2, sim2: 6.98, exit: 8.1, isCritical: false },
  { name: 'ANDRE FRANCO MONTORO', entry: 5.0, sim1: 6.1, sim2: 7.05, exit: 7.2, isCritical: false },
  { name: 'RACHEL DE AGUIAR', entry: 4.6, sim1: 6.1, sim2: 5.84, exit: 5.9, isCritical: true }, // Exit 5.9 -> Critical
  { name: 'GILDA PIORINO', entry: 5.2, sim1: 6.0, sim2: 7.24, exit: 7.7, isCritical: false },
  { name: 'MARIA ZARA', entry: 5.1, sim1: 6.0, sim2: 6.60, exit: 7.8, isCritical: false },
  { name: 'PADRE ZEZINHO', entry: 4.9, sim1: 5.7, sim2: 6.30, exit: 7.6, isCritical: false },
  { name: 'FRANCISCO DE ASSIS', entry: 6.2, sim1: 5.7, sim2: 5.69, exit: 7.2, isCritical: true },
  { name: 'ODETE CORRÊA', entry: 6.2, sim1: 5.6, sim2: 6.38, exit: 7.7, isCritical: false },
  { name: 'MOACYR DE ALMEIDA', entry: 4.5, sim1: 5.6, sim2: 6.22, exit: 7.4, isCritical: false },
  { name: 'ISABEL DO CARMO', entry: 5.2, sim1: 5.6, sim2: 6.47, exit: 8.5, isCritical: false },
  { name: 'DONA MINICA', entry: 5.0, sim1: 5.6, sim2: 6.00, exit: 6.7, isCritical: false },
  { name: 'SERAFIM', entry: 5.2, sim1: 5.6, sim2: 6.25, exit: 7.6, isCritical: false },
  { name: 'AUGUSTO CESAR', entry: 5.1, sim1: 5.6, sim2: 6.20, exit: 8.0, isCritical: false },
  { name: 'REGINA CÉLIA', entry: 4.4, sim1: 5.6, sim2: 6.28, exit: 6.6, isCritical: false },
  { name: 'MARIA HELENA', entry: 4.6, sim1: 5.4, sim2: 5.01, exit: 6.8, isCritical: true },
  { name: 'MARIO BONOTTI', entry: 5.3, sim1: 5.3, sim2: 6.21, exit: 7.8, isCritical: false },
  { name: 'JOÃO CESÁRIO', entry: 4.4, sim1: 5.3, sim2: 5.77, exit: 6.5, isCritical: false },
  { name: 'JULIETA REALE', entry: 4.7, sim1: 5.2, sim2: 5.42, exit: 5.6, isCritical: true }, // Exit 5.6 -> Critical
  { name: 'SEU JUQUINHA', entry: 4.2, sim1: 5.1, sim2: 6.43, exit: 7.9, isCritical: false },
  { name: 'ALEXANDRE MACHADO', entry: 4.8, sim1: 4.8, sim2: 6.07, exit: 7.3, isCritical: false },
  { name: 'MARIO DE ASSIS', entry: 4.4, sim1: 4.7, sim2: 6.39, exit: 7.0, isCritical: false },
  { name: 'VITO ARDITO', entry: 3.7, sim1: 4.6, sim2: 5.14, exit: 6.6, isCritical: true },
  { name: 'JOÃO KOLENDA', entry: 4.3, sim1: 4.6, sim2: 6.69, exit: 6.6, isCritical: false },
  { name: 'MADALENA CALTABIANO', entry: 4.7, sim1: 4.6, sim2: 5.98, exit: 7.3, isCritical: false },
  { name: 'ABDIAS', entry: 4.1, sim1: 4.5, sim2: 5.43, exit: 7.5, isCritical: true },
  { name: 'LAURO VICENTE', entry: 4.0, sim1: 4.5, sim2: 5.46, exit: 6.1, isCritical: true },
  { name: 'ELIAS BARGIS', entry: 3.7, sim1: 4.3, sim2: 5.05, exit: 5.7, isCritical: true }, // Exit 5.7 -> Critical
  { name: 'YVONE', entry: 3.3, sim1: 4.1, sim2: 5.00, exit: 5.4, isCritical: true }, // Exit 5.4 -> Critical
  { name: 'RUTH AZEVEDO', entry: 3.4, sim1: 3.6, sim2: 5.90, exit: 6.6, isCritical: false },
  { name: 'ORLANDO PIRES', entry: 5.4, sim1: 3.4, sim2: 5.60, exit: 6.7, isCritical: false },
  { name: 'ARTHUR DE ANDRADE', entry: 4.5, sim1: 3.3, sim2: 5.88, exit: 7.3, isCritical: false },
];

export const INITIAL_SCHOOL_DATA: SchoolData[] = RAW_ENTRIES.map(school => {
  // Strict Gain Formula: ((Exit - Entry) / Entry) * 100
  const gainPercent = ((school.exit - school.entry) / school.entry) * 100;

  // Internal Oscillation: ((Sim2 - Sim1) / Sim1) * 100
  const internalOscillation = ((school.sim2 - school.sim1) / school.sim1) * 100;
  
  // Calculate Status dynamically based on new business rules
  const status = calculateStatus(school.exit, gainPercent);

  // Auto-flag Critical based on status (syncs manual flag with logic)
  const isCritical = status === EvolutionStatus.CRITICAL || school.isCritical;

  return {
    ...school,
    absDiff: parseFloat((school.exit - school.entry).toFixed(1)),
    gainPercent: parseFloat(gainPercent.toFixed(2)),
    internalOscillation: parseFloat(internalOscillation.toFixed(2)),
    status,
    isCritical
  };
});