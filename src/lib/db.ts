import { promises as fs } from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'registrations.json');

export interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  status: 'pending' | 'completed' | 'cancelled';
  stripeSessionId?: string;
  paymentIntentId?: string;
  createdAt: string;
  updatedAt?: string;
}

interface Database {
  registrations: Registration[];
}

async function ensureDbExists(): Promise<void> {
  try {
    const dir = path.dirname(DB_PATH);
    await fs.mkdir(dir, { recursive: true });
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify({ registrations: [] }, null, 2));
  }
}

async function readDb(): Promise<Database> {
  await ensureDbExists();
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

async function writeDb(db: Database): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

export async function saveRegistration(
  data: Omit<Registration, 'id'>
): Promise<Registration> {
  const db = await readDb();
  
  const registration: Registration = {
    ...data,
    id: `reg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  };
  
  db.registrations.push(registration);
  await writeDb(db);
  
  return registration;
}

export async function updateRegistration(
  id: string,
  updates: Partial<Registration>
): Promise<Registration | null> {
  const db = await readDb();
  
  const index = db.registrations.findIndex((r) => r.id === id);
  if (index === -1) return null;
  
  db.registrations[index] = {
    ...db.registrations[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  await writeDb(db);
  return db.registrations[index];
}

export async function getRegistration(id: string): Promise<Registration | null> {
  const db = await readDb();
  return db.registrations.find((r) => r.id === id) || null;
}

export async function getRegistrationByEmail(email: string): Promise<Registration | null> {
  const db = await readDb();
  return db.registrations.find((r) => r.email === email) || null;
}

export async function getAllRegistrations(): Promise<Registration[]> {
  const db = await readDb();
  return db.registrations;
}

export async function getRegistrationCount(): Promise<number> {
  const db = await readDb();
  return db.registrations.filter((r) => r.status === 'completed').length;
}
