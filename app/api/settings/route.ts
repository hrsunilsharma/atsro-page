
import { getCloudflareContext } from "@opennextjs/cloudflare";

async function getEnv() {
  const { env } = await getCloudflareContext({ async: true });
  return env as {
    DB: any;
    ADMIN_PASSWORD: string;
  };
}

export async function GET() {
  try {
    const env = await getEnv();
    const result = await env.DB.prepare(
      "SELECT site_name, phone FROM site_settings WHERE id = 1"
    ).first();

    if (!result) {
      return Response.json({ error: "Settings nahi mili" }, { status: 404 });
    }

    return Response.json(result);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const env = await getEnv();

    if (
      !env.ADMIN_PASSWORD ||
      req.headers.get("x-admin-key") !== env.ADMIN_PASSWORD
    ) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const env = await getEnv();

    if (
      !env.ADMIN_PASSWORD ||
      req.headers.get("x-admin-key") !== env.ADMIN_PASSWORD
    ) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json() as {
      site_name?: string;
      phone?: string;
    };

    const name = body.site_name?.trim();
    const phone = body.phone?.trim();

    if (!name || !phone) {
      return Response.json(
        { error: "Name aur Number dono zaroori hain" },
        { status: 400 }
      );
    }

    await env.DB.prepare(
      "UPDATE site_settings SET site_name = ?, phone = ? WHERE id = 1"
    ).bind(name, phone).run();

    return Response.json({ success: true });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Save nahi hua" }, { status: 500 });
  }
}
