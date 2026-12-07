import { promises as fs } from "fs";
import path from "path";

export type Testimonial = {
  id: string;
  name: string;
  number: string;
  feedback: string;
  video?: string;
  createdAt: string;
};

const DIR = path.join(process.cwd(), "data");
export const UPLOADS = path.join(DIR, "uploads");
const FILE = path.join(DIR, "testimonials.json");

export async function readAll(): Promise<Testimonial[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

export async function writeAll(list: Testimonial[]) {
  await fs.mkdir(UPLOADS, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
}

export const isAdmin = (req: Request) => {
  const key = process.env.ADMIN_PASSWORD;
  return !!key && req.headers.get("x-admin-key") === key;
};