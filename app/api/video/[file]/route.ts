
export async function GET() {
  return Response.json(
    { error: "Video feature is disabled" },
    { status: 404 }
  );
}
