import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const DEMO_TAG = "demo-seed";

async function main() {
  const demoCustomers = await prisma.customer.findMany({
    where: { notes: DEMO_TAG },
    select: { id: true },
  });

  if (demoCustomers.length === 0) {
    console.log("No demo data to reset.");
    return;
  }

  const customerIds = demoCustomers.map((c) => c.id);

  await prisma.payment.deleteMany({
    where: { notes: DEMO_TAG },
  });

  const demoJobs = await prisma.job.findMany({
    where: { notes: DEMO_TAG },
    select: { id: true, bookingId: true },
  });
  const jobIds = demoJobs.map((j) => j.id);
  const bookingIds = demoJobs.map((j) => j.bookingId);

  await prisma.jobService.deleteMany({ where: { jobId: { in: jobIds } } });
  await prisma.job.deleteMany({ where: { id: { in: jobIds } } });
  await prisma.bookingService.deleteMany({ where: { bookingId: { in: bookingIds } } });
  await prisma.booking.deleteMany({ where: { id: { in: bookingIds } } });
  await prisma.inquiry.deleteMany({ where: { message: DEMO_TAG } });
  await prisma.vehicle.deleteMany({ where: { customerId: { in: customerIds } } });
  await prisma.customer.deleteMany({ where: { id: { in: customerIds } } });

  console.log("Demo data cleared.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
