import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
    const adminEmail = "admin@finance.com";
    const analystEmail = "analyst@finance.com";
    const viewerEmail = "viewer@finance.com";
    const password = await bcrypt.hash("password123", 10);
    // Create Admin
    await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            email: adminEmail,
            name: "Admin User",
            password,
            role: "ADMIN",
            status: "ACTIVE",
        },
    });
    // Create Analyst
    await prisma.user.upsert({
        where: { email: analystEmail },
        update: {},
        create: {
            email: analystEmail,
            name: "Analyst User",
            password,
            role: "ANALYST",
            status: "ACTIVE",
        },
    });
    // Create Viewer
    await prisma.user.upsert({
        where: { email: viewerEmail },
        update: {},
        create: {
            email: viewerEmail,
            name: "Viewer User",
            password,
            role: "VIEWER",
            status: "ACTIVE",
        },
    });
    console.log("Seeding finished.");
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map