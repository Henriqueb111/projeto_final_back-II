import dotenv from 'dotenv';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client';

dotenv.config({ quiet: true });

const connectionString = process.env.DATABASE_URL;
if (!connectionString || connectionString.trim() === '') {
  throw new Error('Variável de ambiente obrigatória ausente: DATABASE_URL');
}

const adapter = new PrismaMariaDb(connectionString);

export const prisma = new PrismaClient({ adapter });
