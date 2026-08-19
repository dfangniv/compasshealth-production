import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

type PairRequest = {
  id1?: unknown;
  id2?: unknown;
};

export async function POST(request: Request) {
  let body: PairRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (
    typeof body?.id1 !== "string" ||
    body.id1.length === 0 ||
    typeof body?.id2 !== "string" ||
    body.id2.length === 0
  ) {
    return NextResponse.json(
      { error: "Two node ids are required" },
      { status: 400 }
    );
  }

  try {
    const data = await withNeo4jSession(async (session) => {
      const result = await session.run(
        `
        MATCH (first)-[relationship]-(second)
        WHERE elementId(first) = $id1
          AND elementId(second) = $id2
        RETURN
          type(relationship) AS type,
          properties(relationship) AS properties
        LIMIT 1
        `,
        { id1: body.id1, id2: body.id2 }
      );

      if (result.records.length === 0) {
        return null;
      }

      return {
        type: result.records[0].get("type"),
        properties: result.records[0].get("properties"),
      };
    });

    return NextResponse.json(toJsonSafe(data));
  } catch (error) {
    console.error("Pair interaction query failed:", error);

    return NextResponse.json(
      { error: "Query failed" },
      { status: 500 }
    );
  }
}
