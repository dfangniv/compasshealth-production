import { NextResponse } from "next/server";
import {
  getNeo4jDatabase,
  withNeo4jSession,
} from "@/lib/neo4j";

export const runtime = "nodejs";

export async function GET() {
  try {
    const status = await withNeo4jSession(async (session) => {
      const result = await session.run(
        "RETURN 'connected' AS status"
      );

      return result.records[0].get("status");
    });

    return NextResponse.json(
      {
        ok: true,
        database: getNeo4jDatabase(),
        status,
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("Neo4j health check failed:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Database connection failed",
      },
      { status: 500 }
    );
  }
}
