import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import { readAll, writeAll, isAdmin, UPLOADS, type Testimonial } from "@/lib/store";

export const dynamic = "force-dynamic";

// Public: number hide hota hai. Admin (?admin=1): sab kuch.
export async function GET(req: Request) {
  const list = await readAll();
  if (new URL(req.url).searchParams.get("admin") === "1") {
    if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json(list);
  }
  return NextResponse.json(
    list.map(({ id, name, feedback, video, createdAt }) => ({ id, name, feedback, video, createdAt }))
  );
}

export async function POST(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const name = String(form.get("name") || "").trim();
  const number = String(form.get("number") || "").trim();
  const feedback = String(form.get("feedback") || "").trim();
  const file = form.get("video");

  if (!name || !number)
    return NextResponse.json({ error: "Name aur number zaroori hai" }, { status: 400 });

  let video: string | undefined;
  if (file instanceof File && file.size > 0) {
    if (!file.type.startsWith("video/"))
      return NextResponse.json({ error: "Sirf video file allowed hai" }, { status: 400 });
    const ext = (path.extname(file.name) || ".mp4").toLowerCase().replace(/[^.a-z0-9]/g, "");
    video = `${randomUUID()}${ext}`;
    await fs.mkdir(UPLOADS, { recursive: true });
    await fs.writeFile(path.join(UPLOADS, video), Buffer.from(await file.arrayBuffer()));
  }

  const item: Testimonial = {
    id: randomUUID(),
    name,
    number,
    feedback,
    video,
    createdAt: new Date().toISOString(),
  };
  await writeAll([item, ...(await readAll())]);
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  if (!isAdmin(req)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  const list = await readAll();
  const target = list.find((t) => t.id === id);
  if (!target) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (target.video) await fs.rm(path.join(UPLOADS, path.basename(target.video)), { force: true });
  await writeAll(list.filter((t) => t.id !== id));
  return NextResponse.json({ ok: true });
}