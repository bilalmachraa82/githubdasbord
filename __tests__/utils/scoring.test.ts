import { describe, it, expect } from 'vitest';

// Scoring utility functions (extracted logic)
const calculatePriorityScore = (
  profitPotential: number,
  deploymentReadiness: number,
  maturity: number,
  effortWeeks: number,
  riskLevel: string
): number => {
  const maxEffort = 52;
  const effortInverse = 100 - (effortWeeks / maxEffort) * 100;
  
  const riskMap: Record<string, number> = {
    'baixo': 1, 'low': 1,
    'médio': 2, 'medium': 2,
    'alto': 3, 'high': 3,
    'crítico': 4, 'critical': 4,
  };
  const riskValue = riskMap[riskLevel?.toLowerCase?.()] ?? 2;
  const riskInverse = 100 - (riskValue * 25);

  return (
    profitPotential * 0.35 +
    deploymentReadiness * 0.25 +
    maturity * 0.15 +
    effortInverse * 0.15 +
    riskInverse * 0.10
  );
};

const calculateQuickWinScore = (
  profitPotential: number,
  deploymentReadiness: number,
  effortWeeks: number,
  riskLevel: string
): number => {
  const maxEffort = 52;
  const effortInverse = 100 - (effortWeeks / maxEffort) * 100;
  
  const riskMap: Record<string, number> = {
    'baixo': 1, 'low': 1,
    'médio': 2, 'medium': 2,
    'alto': 3, 'high': 3,
    'crítico': 4, 'critical': 4,
  };
  const riskValue = riskMap[riskLevel?.toLowerCase?.()] ?? 2;
  const riskInverse = 100 - (riskValue * 25);

  return (
    effortInverse * 0.40 +
    profitPotential * 0.30 +
    deploymentReadiness * 0.20 +
    riskInverse * 0.10
  );
};

describe('Scoring Utils', () => {
  describe('calculatePriorityScore', () => {
    it('should calculate priority score correctly', () => {
      const score = calculatePriorityScore(80, 60, 50, 4, 'baixo');
      // 80*0.35 + 60*0.25 + 50*0.15 + (100-4/52*100)*0.15 + (100-25)*0.10
      // = 28 + 15 + 7.5 + 13.85 + 7.5 = 71.85
      expect(score).toBeGreaterThan(70);
      expect(score).toBeLessThan(75);
    });

    it('should penalize high risk repos', () => {
      const lowRiskScore = calculatePriorityScore(80, 60, 50, 4, 'baixo');
      const highRiskScore = calculatePriorityScore(80, 60, 50, 4, 'alto');
      
      expect(lowRiskScore).toBeGreaterThan(highRiskScore);
    });

    it('should penalize high effort repos', () => {
      const lowEffortScore = calculatePriorityScore(80, 60, 50, 2, 'médio');
      const highEffortScore = calculatePriorityScore(80, 60, 50, 20, 'médio');
      
      expect(lowEffortScore).toBeGreaterThan(highEffortScore);
    });
  });

  describe('calculateQuickWinScore', () => {
    it('should favor low effort projects', () => {
      const quickScore = calculateQuickWinScore(70, 50, 2, 'médio');
      const slowScore = calculateQuickWinScore(70, 50, 20, 'médio');
      
      expect(quickScore).toBeGreaterThan(slowScore);
    });

    it('should give high scores to quick wins', () => {
      // High profit, decent readiness, low effort, low risk
      const score = calculateQuickWinScore(85, 70, 2, 'baixo');
      
      expect(score).toBeGreaterThan(75);
    });
  });
});
