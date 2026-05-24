import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import validateNodeTree from '../../../core/schema/validate';

const DATA_DIR = path.join(process.cwd(), "data", "projects");

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function GET(req: NextRequest) {
  try {
    await ensureDataDir();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (id) {
      const file = path.join(DATA_DIR, `${id}.json`);
      try {
        const content = await fs.readFile(file, "utf8");
        return NextResponse.json(JSON.parse(content));
      } catch (err) {
        return NextResponse.json({ error: "not_found" }, { status: 404 });
      }
    }

    const files = await fs.readdir(DATA_DIR);
    const projects = await Promise.all(
      files.filter((f) => f.endsWith(".json")).map(async (f) => {
        const content = await fs.readFile(path.join(DATA_DIR, f), "utf8");
        return JSON.parse(content);
      })
    );
    return NextResponse.json(projects);
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await ensureDataDir();
    const body = await req.json();
    // Validate incoming project JSON against node schema
    const { valid, errors } = validateNodeTree(body);
    if (!valid) {
      return NextResponse.json({ error: 'validation_failed', errors }, { status: 400 });
    }
    const id = body?.id ?? randomUUID();
    const file = path.join(DATA_DIR, `${id}.json`);
    const payload = { ...body, id };
    await fs.writeFile(file, JSON.stringify(payload, null, 2), "utf8");
    return NextResponse.json({ ok: true, id });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || String(err) }, { status: 500 });
  }
}
