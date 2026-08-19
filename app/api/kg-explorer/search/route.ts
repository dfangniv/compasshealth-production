import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

const searchIndexes = {
  western: "Name_index_en",
  tcm: "Name_index",
} as const;

type SearchScope = keyof typeof searchIndexes;

function isSearchScope(value: string | null): value is SearchScope {
  return value === "western" || value === "tcm";
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();
  const scope = searchParams.get("scope");

  if (!isSearchScope(scope)) {
    return NextResponse.json(
      { error: "Invalid search scope" },
      { status: 400 }
    );
  }

  if (!q) {
    return NextResponse.json([]);
  }

  try {
    const data = await withNeo4jSession(async (session) => {
      const result = await session.run(
        `
        CALL db.index.fulltext.queryNodes($index, $query)
        YIELD node
        RETURN
          elementId(node) AS id,
          labels(node)[0] AS label,
          properties(node) AS properties
        LIMIT 5
        `,
        {
          index: searchIndexes[scope],
          query: q,
        }
      );

      return result.records.map((record) => ({
        ...record.get("properties"),
        id: record.get("id"),
        label: record.get("label"),
      }));
    });

    return NextResponse.json(toJsonSafe(data));
  } catch (error) {
    console.error("KG Explorer search failed:", error);

    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
