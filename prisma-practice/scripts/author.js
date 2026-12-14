import { PrismaClient } from "../generated/prisma//client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

import "dotenv/config";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({
    adapter
});


async function main() {
    const author = await prisma.author.create({
        data: {
            name: "Ada Lovelace",
            email: "ada.lovelace@example.com"
        }
    });

    console.log("Created author:", author);

    const authors = await prisma.author.findMany();

    console.log("All authors:", authors);
}


main()
    .catch((error) => {
        console.error("Error:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });