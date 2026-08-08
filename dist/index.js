import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { Client } from "pg";
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});
const prisma = new PrismaClient({
    adapter
});
async function createUser() {
    const user = await prisma.user.findFirst({
        where: {
            id: 1
        }
    });
}
createUser();
//# sourceMappingURL=index.js.map