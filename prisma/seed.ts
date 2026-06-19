import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.staff.upsert({
    where: { email: "admin@waxking.com" },
    update: {},
    create: {
      email: "admin@waxking.com",
      name: "Admin User",
      passwordHash,
      role: "admin",
    },
  });

  await prisma.capacitySettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      maxVehiclesPerDay: 6,
    },
  });

  const bays = ["Bay 1", "Bay 2", "Bay 3"];
  for (const name of bays) {
    await prisma.bay.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const services = [
    {
      name: "Basic Detail",
      description: "Essential interior and exterior cleaning package",
      price: 149,
      category: "Package",
    },
    {
      name: "Premium Detail",
      description: "Comprehensive detailing with paint enhancement",
      price: 299,
      category: "Package",
    },
    {
      name: "Ultimate Detail",
      description: "Full showroom restoration package",
      price: 599,
      category: "Package",
    },
    {
      name: "Exterior Detailing",
      description: "Complete exterior wash, clay bar, polish, and wax",
      price: 129,
      category: "Exterior",
    },
    {
      name: "Interior Detailing",
      description: "Deep interior cleaning and conditioning",
      price: 149,
      category: "Interior",
    },
    {
      name: "Ceramic Coating",
      description: "Advanced nano-ceramic protection",
      price: 799,
      category: "Protection",
    },
    {
      name: "Paint Correction",
      description: "Multi-stage polishing for mirror finish",
      price: 499,
      category: "Correction",
    },
  ];

  for (const service of services) {
    const existing = await prisma.service.findFirst({
      where: { name: service.name },
    });
    if (!existing) {
      await prisma.service.create({ data: service });
    }
  }

  console.log("Seed completed: admin@waxking.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
