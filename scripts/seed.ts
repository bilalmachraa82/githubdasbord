import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create test user (john@doe.com)
  const hashedPassword1 = await bcrypt.hash('johndoe123', 10);
  await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      password: hashedPassword1,
      name: 'John Doe',
    },
  });
  console.log('✅ Test user created: john@doe.com');

  // Create Bilal user
  const hashedPassword2 = await bcrypt.hash('bilal2026', 10);
  await prisma.user.upsert({
    where: { email: 'bilal@example.com' },
    update: {},
    create: {
      email: 'bilal@example.com',
      password: hashedPassword2,
      name: 'Bilal Machraa',
    },
  });
  console.log('✅ Bilal user created: bilal@example.com');

  // Load consolidated data
  const dataPath = path.join(__dirname, '..', 'data', 'consolidated_data.json');
  const rawData = fs.readFileSync(dataPath, 'utf-8');
  const data = JSON.parse(rawData);

  console.log(`📊 Found ${data?.repositories?.length ?? 0} repositories to seed`);

  // Clear existing repositories
  await prisma.repository.deleteMany({});
  console.log('🗑️  Cleared existing repositories');

  // Seed repositories
  let count = 0;
  for (const repo of data?.repositories ?? []) {
    try {
      await prisma.repository.create({
        data: {
          name: repo?.name ?? 'unknown',
          url: repo?.url ?? '',
          description: repo?.description ?? '',
          classification: repo?.classification ?? 'other',
          isArchived: repo?.is_archived ?? false,
          kanbanColumn: repo?.kanban_column ?? 'Backlog',
          actionCategory: repo?.action_category ?? 'BACKLOG',
          
          // Deployment
          deploymentReadiness: repo?.technical?.deployment_readiness?.percentage ?? 0,
          deploymentChecklist: repo?.technical?.deployment_readiness?.checklist ?? {},
          
          // Scores
          priorityScore: repo?.scores?.priority_score ?? 0,
          quickWinScore: repo?.scores?.quick_win_score ?? 0,
          roiScore: repo?.scores?.roi_score ?? 0,
          profitPotentialScore: repo?.monetization?.profit_potential_score ?? 0,
          
          // Maturity
          maturityScore: repo?.technical?.maturity_2026?.overall_score ?? 0,
          maturityBreakdown: repo?.technical?.maturity_2026?.subscores ?? {},
          
          // Effort & Risk
          effortWeeks: repo?.technical?.estimated_effort?.effort_weeks ?? 0,
          riskLevel: repo?.technical?.estimated_effort?.risk_level ?? 'unknown',
          
          // Monetization
          segments: repo?.monetization?.segments ?? [],
          jobToBeDone: (repo?.monetization?.job_to_be_done ?? '').substring(0, 5000),
          setupFeeMin: repo?.monetization?.pricing?.setup_fee_min ?? 0,
          setupFeeMax: repo?.monetization?.pricing?.setup_fee_max ?? 0,
          maintenanceMonthlyMin: repo?.monetization?.pricing?.maintenance_monthly_min ?? 0,
          maintenanceMonthlyMax: repo?.monetization?.pricing?.maintenance_monthly_max ?? 0,
          risks: repo?.monetization?.risks ?? [],
          
          // Technical
          inventory: repo?.inventory ?? {},
          technical: repo?.technical ?? {},
          recommendations: repo?.recommendations ?? {},
        },
      });
      count++;
    } catch (error) {
      console.error(`❌ Error seeding ${repo?.name}:`, error);
    }
  }

  console.log(`✅ Seeded ${count} repositories successfully`);
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
