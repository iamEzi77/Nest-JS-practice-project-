import { PrismaClient } from '@prisma/client';

//We use this “global PrismaClient” pattern to avoid creating a new database connection every time your code reloads

let prisma: PrismaClient;

//global.prisma is stored in the Node.js global object
//If the server reloads, it reuses the same client instead of creating a new one
//This prevents database connection leaks and errors
declare global {
  var prisma: PrismaClient | undefined;
}
if (!global.prisma) {
  global.prisma = new PrismaClient();
}

prisma = global.prisma;

export { prisma };
