import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

type PathMode = "herb-to-symptom" | "symptom-to-herb";

type PathRequest = {
  selectedId?: unknown;
  recommendationName?: unknown;
  mode?: unknown;
};

function isPathMode(value: unknown): value is PathMode {
  return value === "herb-to-symptom" || value === "symptom-to-herb";
}

const pathQueries: Record<PathMode, string> = {
  "herb-to-symptom": `
    MATCH
      (n:Herb),
      (m:TCM_symptom {TCM_symptom_name: $recommendationName}),
      p = shortestPath((n)-[*]-(m))
    WHERE elementId(n) = $selectedId
    WITH
      [node IN nodes(p) | node {
        .*,
        label: labels(node)[0],
        id: elementId(node)
      }] AS nodes,
      [relationship IN relationships(p) | relationship {
        .*,
        source: elementId(startNode(relationship)),
        target: elementId(endNode(relationship)),
        tlabel: labels(endNode(relationship))[0]
      }] AS relationships
    RETURN {
      nodes: nodes,
      links: relationships
    } AS json
  `,
  "symptom-to-herb": `
    MATCH
      (n:Herb {Herb_cn_name: $recommendationName}),
      (m:TCM_symptom),
      p = shortestPath((n)-[*]-(m))
    WHERE elementId(m) = $selectedId
    WITH
      [node IN nodes(p) | node {
        .*,
        label: labels(node)[0],
        id: elementId(node)
      }] AS nodes,
      [relationship IN relationships(p) | relationship {
        .*,
        source: elementId(startNode(relationship)),
        target: elementId(endNode(relationship)),
        tlabel: labels(endNode(relationship))[0]
      }] AS relationships
    RETURN {
      nodes: nodes,
      links: relationships
    } AS json
  `,
};

export async function POST(request: Request) {
  let body: PathRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (
    typeof body?.selectedId !== "string" ||
    body.selectedId.trim().length === 0 ||
    typeof body?.recommendationName !== "string" ||
    body.recommendationName.length === 0 ||
    !isPathMode(body?.mode)
  ) {
    return NextResponse.json(
      { error: "A selected id, recommendation name, and valid mode are required" },
      { status: 400 }
    );
  }

  const selectedId = body.selectedId;
  const recommendationName = body.recommendationName;
  const mode = body.mode;

  try {
    const graph = await withNeo4jSession(async (session) => {
      const result = await session.run(pathQueries[mode], {
        selectedId,
        recommendationName,
      });

      return result.records[0]?.get("json") ?? null;
    });

    if (graph === null) {
      return NextResponse.json(
        { error: "Recommendation path not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ graph: toJsonSafe(graph) });
  } catch (error) {
    console.error("TCM recommendation path query failed:", error);

    return NextResponse.json(
      { error: "Query failed" },
      { status: 500 }
    );
  }
}
