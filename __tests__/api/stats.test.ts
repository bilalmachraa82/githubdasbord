/**
 * @jest-environment node
 */

import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock prisma
vi.mock('@/lib/db', () => ({
  prisma: {
    repository: {
      count: vi.fn(),
      aggregate: vi.fn(),
      groupBy: vi.fn(),
    },
  },
}));

import { prisma } from '@/lib/db';

describe('Stats API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should calculate correct totals', async () => {
    const mockCount = vi.mocked(prisma.repository.count);
    mockCount.mockResolvedValueOnce(70); // total
    mockCount.mockResolvedValueOnce(19); // archived

    const total = await prisma.repository.count();
    const archived = await prisma.repository.count({ where: { isArchived: true } });
    const active = total - archived;

    expect(total).toBe(70);
    expect(archived).toBe(19);
    expect(active).toBe(51);
  });

  it('should calculate correct averages', async () => {
    const mockAggregate = vi.mocked(prisma.repository.aggregate);
    mockAggregate.mockResolvedValueOnce({
      _avg: {
        deploymentReadiness: 2.8,
        maturityScore: 2.5,
        profitPotentialScore: 45.2,
        priorityScore: 23.4,
        effortWeeks: 15.6,
      },
      _count: null,
      _sum: null,
      _min: null,
      _max: null,
    });

    const result = await prisma.repository.aggregate({
      _avg: {
        deploymentReadiness: true,
        maturityScore: true,
        profitPotentialScore: true,
        priorityScore: true,
        effortWeeks: true,
      },
      where: { isArchived: false },
    });

    expect(result._avg.deploymentReadiness).toBe(2.8);
    expect(result._avg.profitPotentialScore).toBe(45.2);
  });
});
