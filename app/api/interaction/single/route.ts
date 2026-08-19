import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "Missing node id" },
      { status: 400 }
    );
  }

  try {
    const data = await withNeo4jSession(async (session) => {
      const result = await session.run(
        `
        MATCH path=(p:drug)-[r:negative|positive]-(p2:drug)
        WHERE elementId(p) = $id

        WITH
          [n IN nodes(path) WHERE n <> p | n] AS nodes,
          relationships(path) AS relationships

        WITH
          collect(nodes[-1]) AS nodes,
          collect(DISTINCT relationships[-1]) AS relationships

        RETURN {
          nodes: [n IN nodes | properties(n)],
          links: [r IN relationships | properties(r)]
        } AS json
        `,
        { id }
      );

      if (result.records.length === 0) {
        return {
          nodes: [],
          links: [],
        };
      }

      return result.records[0].get("json");
    });

    return NextResponse.json(toJsonSafe(data));
  } catch (error) {
    console.error("Single DDI query failed:", error);

    return NextResponse.json(
      { error: "Query failed" },
      { status: 500 }
    );
  }
}
