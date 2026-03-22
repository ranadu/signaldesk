import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.incidentUpdate.deleteMany();
  await prisma.incident.deleteMany();

  await prisma.incident.create({
    data: {
      title: "Authentication API returning 500 errors",
      service: "Auth Service",
      severity: "SEV_1",
      status: "INVESTIGATING",
      description: "Spike in 500 errors on login endpoint affecting all users.",
      owner: "Robert",
      updates: {
        create: [
          {
            message: "Incident opened. Investigating elevated error rates across the login flow.",
            status: "INVESTIGATING",
          },
          {
            message: "Initial triage narrowed the issue to token validation requests failing downstream.",
            status: "IDENTIFIED",
          },
        ],
      },
    },
  });

  await prisma.incident.create({
    data: {
      title: "Slow response times on checkout",
      service: "Payments",
      severity: "SEV_2",
      status: "MONITORING",
      description: "Checkout latency increased significantly during peak traffic.",
      owner: "Ops Team",
      updates: {
        create: [
          {
            message: "Autoscaling rules adjusted for payment workers.",
            status: "IDENTIFIED",
          },
          {
            message: "Latency improving after capacity increase. Monitoring impact.",
            status: "MONITORING",
          },
        ],
      },
    },
  });

  await prisma.incident.create({
    data: {
      title: "Customer dashboard intermittently unavailable",
      service: "Frontend Platform",
      severity: "SEV_3",
      status: "RESOLVED",
      description: "Users intermittently received blank pages due to a stale asset deployment.",
      owner: "Frontend Team",
      updates: {
        create: [
          {
            message: "Issue linked to cached JS bundle mismatch after deployment.",
            status: "IDENTIFIED",
          },
          {
            message: "CDN cache purged and clients now receiving correct assets.",
            status: "RESOLVED",
          },
        ],
      },
    },
  });

  console.log("Seeded database with demo incidents.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });