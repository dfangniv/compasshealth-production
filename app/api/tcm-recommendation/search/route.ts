import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  if (q === null || q.trim().length === 0) {
    return NextResponse.json(
      { error: "Search query is required" },
      { status: 400 }
    );
  }

  try {
    const results = await withNeo4jSession(async (session) => {
      const result = await session.run(
        `
        CALL db.index.fulltext.queryNodes("SSP", $sw)
        YIELD node
        RETURN
          elementId(node) AS id,
          labels(node)[0] AS label,
          properties(node) AS properties
        LIMIT 5
        `,
        { sw: q }
      );

      return result.records.map((record) => ({
        ...record.get("properties"),
        id: record.get("id"),
        label: record.get("label"),
      }));
    });

    return NextResponse.json({ results: toJsonSafe(results) });
  } catch (error) {
    console.error("TCM recommendation search failed:", error);

    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
