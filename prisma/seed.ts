import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DEMO_TAG = "demo-seed";

function daysFromNow(days: number, hour = 10) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d;
}

function hoursAgo(hours: number) {
  const d = new Date();
  d.setHours(d.getHours() - hours);
  return d;
}

async function seedFoundation() {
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

  const technicians = [
    { email: "mike@waxking.com", name: "Mike Torres" },
    { email: "james@waxking.com", name: "James Chen" },
    { email: "carlos@waxking.com", name: "Carlos Rivera" },
  ];

  for (const tech of technicians) {
    await prisma.staff.upsert({
      where: { email: tech.email },
      update: { name: tech.name },
      create: {
        ...tech,
        passwordHash,
        role: "technician",
      },
    });
  }

  await prisma.capacitySettings.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default", maxVehiclesPerDay: 6 },
  });

  for (const name of ["Bay 1", "Bay 2", "Bay 3"]) {
    await prisma.bay.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const services = [
    { name: "Basic Detail", description: "Essential interior and exterior cleaning package", price: 149, category: "Package" },
    { name: "Premium Detail", description: "Comprehensive detailing with paint enhancement", price: 299, category: "Package" },
    { name: "Ultimate Detail", description: "Full showroom restoration package", price: 599, category: "Package" },
    { name: "Exterior Detailing", description: "Complete exterior wash, clay bar, polish, and wax", price: 129, category: "Exterior" },
    { name: "Interior Detailing", description: "Deep interior cleaning and conditioning", price: 149, category: "Interior" },
    { name: "Ceramic Coating", description: "Advanced nano-ceramic protection", price: 799, category: "Protection" },
    { name: "Paint Correction", description: "Multi-stage polishing for mirror finish", price: 499, category: "Correction" },
  ];

  for (const service of services) {
    const existing = await prisma.service.findFirst({ where: { name: service.name } });
    if (!existing) {
      await prisma.service.create({ data: service });
    }
  }
}

async function seedDummyData() {
  const existing = await prisma.customer.findFirst({
    where: { notes: DEMO_TAG },
  });

  if (existing) {
    console.log("Dummy data already present — skipping (delete demo customers to re-seed)");
    return;
  }

  const [services, bays, technicians] = await Promise.all([
    prisma.service.findMany(),
    prisma.bay.findMany(),
    prisma.staff.findMany({ where: { role: "technician" } }),
  ]);

  const svc = (name: string) => services.find((s) => s.name === name)!;
  const bay = (i: number) => bays[i % bays.length];
  const tech = (i: number) => technicians[i % technicians.length];

  type CustomerSeed = {
    name: string;
    email: string;
    phone: string;
    vehicle: { make: string; model: string; variant?: string; licensePlate: string; paintColorCode?: string };
  };

  const customers: CustomerSeed[] = [
    { name: "Sarah Mitchell", email: "sarah.m@email.com", phone: "(555) 201-4401", vehicle: { make: "BMW", model: "M4", variant: "Competition", licensePlate: "8WKX442", paintColorCode: "C4W" } },
    { name: "David Okonkwo", email: "david.o@email.com", phone: "(555) 201-4402", vehicle: { make: "Mercedes-Benz", model: "GLE 450", licensePlate: "7MRT119", paintColorCode: "197" } },
    { name: "Emily Rodriguez", email: "emily.r@email.com", phone: "(555) 201-4403", vehicle: { make: "Tesla", model: "Model Y", variant: "Performance", licensePlate: "9TYL553", paintColorCode: "PNY" } },
    { name: "Michael Park", email: "michael.p@email.com", phone: "(555) 201-4404", vehicle: { make: "Porsche", model: "911 Carrera", licensePlate: "4POR911", paintColorCode: "A1" } },
    { name: "Jessica Turner", email: "jessica.t@email.com", phone: "(555) 201-4405", vehicle: { make: "Audi", model: "RS5", licensePlate: "6AUD225", paintColorCode: "N9" } },
    { name: "Robert Hayes", email: "robert.h@email.com", phone: "(555) 201-4406", vehicle: { make: "Range Rover", model: "Sport", licensePlate: "3RRV778", paintColorCode: "1AA" } },
    { name: "Amanda Liu", email: "amanda.l@email.com", phone: "(555) 201-4407", vehicle: { make: "Lexus", model: "RX 350", licensePlate: "2LEX901", paintColorCode: "223" } },
    { name: "Chris Thompson", email: "chris.t@email.com", phone: "(555) 201-4408", vehicle: { make: "Ford", model: "F-150", variant: "Raptor", licensePlate: "5F150RR", paintColorCode: "UM" } },
  ];

  const createdCustomers = [];
  for (const c of customers) {
    const customer = await prisma.customer.create({
      data: {
        name: c.name,
        email: c.email,
        phone: c.phone,
        notes: DEMO_TAG,
        vehicles: {
          create: {
            make: c.vehicle.make,
            model: c.vehicle.model,
            variant: c.vehicle.variant,
            licensePlate: c.vehicle.licensePlate,
            paintColorCode: c.vehicle.paintColorCode,
          },
        },
      },
      include: { vehicles: true },
    });
    createdCustomers.push(customer);
  }

  const inquiries = [
    { name: "Tom Bradley", phone: "(555) 301-1101", email: "tom.b@email.com", serviceRequest: "Ceramic Coating - $799", channel: "WEB", status: "JUST_INQUIRY", daysAgo: 0 },
    { name: "Lisa Nguyen", phone: "(555) 301-1102", email: "lisa.n@email.com", serviceRequest: "Premium Detail - $299", channel: "WHATSAPP", status: "INTERESTED", daysAgo: 1 },
    { name: "Kevin Walsh", phone: "(555) 301-1103", email: "kevin.w@email.com", serviceRequest: "Paint Correction - $499", channel: "PHONE", status: "INTERESTED", daysAgo: 0 },
    { name: "Nina Patel", phone: "(555) 301-1104", email: "nina.p@email.com", serviceRequest: "Ultimate Detail - $599", channel: "WALK_IN", status: "JUST_INQUIRY", daysAgo: 2 },
    { name: "Brian Cooper", phone: "(555) 301-1105", email: "brian.c@email.com", serviceRequest: "Interior Detailing - $149", channel: "WEB", status: "JUST_INQUIRY", daysAgo: 0 },
    { name: "Olivia Grant", phone: "(555) 301-1106", email: "olivia.g@email.com", serviceRequest: "Exterior Detailing - $129", channel: "PHONE", status: "INTERESTED", daysAgo: 3 },
  ];

  for (const inq of inquiries) {
    await prisma.inquiry.create({
      data: {
        name: inq.name,
        phone: inq.phone,
        email: inq.email,
        serviceRequest: inq.serviceRequest,
        channel: inq.channel,
        status: inq.status,
        message: DEMO_TAG,
        createdAt: daysFromNow(-inq.daysAgo),
      },
    });
  }

  type JobSeed = {
    customerIndex: number;
    serviceNames: string[];
    scheduledDayOffset: number;
    arrivalWindow: string;
    bayIndex: number;
    status: string;
    paymentStatus: string;
    deposit: number;
    payments: { amount: number; method: string; hoursAgo?: number }[];
    techIndex: number;
  };

  const jobSeeds: JobSeed[] = [
    { customerIndex: 0, serviceNames: ["Premium Detail"], scheduledDayOffset: 0, arrivalWindow: "8:00 AM - 9:00 AM", bayIndex: 0, status: "IN_PROGRESS", paymentStatus: "PARTIAL", deposit: 100, payments: [{ amount: 50, method: "card", hoursAgo: 2 }], techIndex: 0 },
    { customerIndex: 1, serviceNames: ["Ceramic Coating"], scheduledDayOffset: 0, arrivalWindow: "9:30 AM - 10:30 AM", bayIndex: 1, status: "IN_PROGRESS", paymentStatus: "PARTIAL", deposit: 200, payments: [], techIndex: 1 },
    { customerIndex: 2, serviceNames: ["Basic Detail", "Interior Detailing"], scheduledDayOffset: 0, arrivalWindow: "11:00 AM - 12:00 PM", bayIndex: 2, status: "PENDING", paymentStatus: "UNPAID", deposit: 0, payments: [], techIndex: 2 },
    { customerIndex: 3, serviceNames: ["Paint Correction"], scheduledDayOffset: 0, arrivalWindow: "1:00 PM - 2:00 PM", bayIndex: 0, status: "PENDING", paymentStatus: "UNPAID", deposit: 0, payments: [], techIndex: 0 },
    { customerIndex: 4, serviceNames: ["Ultimate Detail"], scheduledDayOffset: 0, arrivalWindow: "2:30 PM - 3:30 PM", bayIndex: 1, status: "PENDING", paymentStatus: "PARTIAL", deposit: 150, payments: [], techIndex: 1 },
    { customerIndex: 5, serviceNames: ["Exterior Detailing"], scheduledDayOffset: 0, arrivalWindow: "4:00 PM - 5:00 PM", bayIndex: 2, status: "PENDING", paymentStatus: "UNPAID", deposit: 0, payments: [], techIndex: 2 },
    { customerIndex: 6, serviceNames: ["Premium Detail"], scheduledDayOffset: -1, arrivalWindow: "10:00 AM - 11:00 AM", bayIndex: 0, status: "COMPLETED", paymentStatus: "UNPAID", deposit: 0, payments: [], techIndex: 0 },
    { customerIndex: 7, serviceNames: ["Ceramic Coating", "Paint Correction"], scheduledDayOffset: -2, arrivalWindow: "9:00 AM - 11:00 AM", bayIndex: 1, status: "DELIVERED", paymentStatus: "PAID", deposit: 300, payments: [{ amount: 998, method: "transfer", hoursAgo: 26 }], techIndex: 1 },
    { customerIndex: 0, serviceNames: ["Interior Detailing"], scheduledDayOffset: 1, arrivalWindow: "10:00 AM - 11:00 AM", bayIndex: 0, status: "PENDING", paymentStatus: "UNPAID", deposit: 0, payments: [], techIndex: 2 },
    { customerIndex: 3, serviceNames: ["Basic Detail"], scheduledDayOffset: -1, arrivalWindow: "3:00 PM - 4:00 PM", bayIndex: 2, status: "COMPLETED", paymentStatus: "PARTIAL", deposit: 75, payments: [{ amount: 50, method: "cash", hoursAgo: 4 }], techIndex: 0 },
  ];

  for (const seed of jobSeeds) {
    const customer = createdCustomers[seed.customerIndex];
    const vehicle = customer.vehicles[0];
    const selectedServices = seed.serviceNames.map((n) => svc(n));
    const grossTotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
    const paymentsTotal = seed.payments.reduce((sum, p) => sum + p.amount, 0);
    const totalPaid = seed.deposit + paymentsTotal;
    const balanceDue = Math.max(0, grossTotal - totalPaid);

    const scheduledDate = daysFromNow(seed.scheduledDayOffset, 9 + (seed.bayIndex * 2));

    const booking = await prisma.booking.create({
      data: {
        customerId: customer.id,
        vehicleId: vehicle.id,
        bayId: bay(seed.bayIndex).id,
        scheduledDate,
        arrivalWindow: seed.arrivalWindow,
        notes: DEMO_TAG,
        services: {
          create: selectedServices.map((s) => ({
            serviceId: s.id,
            price: s.price,
          })),
        },
      },
    });

    const job = await prisma.job.create({
      data: {
        bookingId: booking.id,
        vehicleId: vehicle.id,
        technicianId: seed.status !== "PENDING" ? tech(seed.techIndex).id : null,
        status: seed.status,
        paymentStatus: seed.paymentStatus,
        grossTotal,
        depositAmount: seed.deposit,
        balanceDue,
        notes: DEMO_TAG,
        completedAt: seed.status === "COMPLETED" || seed.status === "DELIVERED" ? hoursAgo(6) : null,
        deliveredAt: seed.status === "DELIVERED" ? hoursAgo(2) : null,
        services: {
          create: selectedServices.map((s) => ({
            serviceId: s.id,
            price: s.price,
          })),
        },
      },
    });

    for (const payment of seed.payments) {
      await prisma.payment.create({
        data: {
          jobId: job.id,
          amount: payment.amount,
          method: payment.method,
          notes: DEMO_TAG,
          createdAt: payment.hoursAgo ? hoursAgo(payment.hoursAgo) : new Date(),
        },
      });
    }
  }

  console.log("Dummy data seeded:");
  console.log(`  - ${customers.length} customers with vehicles`);
  console.log(`  - ${inquiries.length} inquiries`);
  console.log(`  - ${jobSeeds.length} bookings/jobs (${jobSeeds.filter((j) => j.scheduledDayOffset === 0).length} today)`);
}

async function main() {
  await seedFoundation();
  await seedDummyData();
  console.log("\nSeed completed: admin@waxking.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
