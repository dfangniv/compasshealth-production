import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

const graphSettings = {
  western: {
    relationshipFilter: "dpi_targets|indicates|side_effect",
    limit: 100,
  },
  tcm: {
    relationshipFilter: "targets|indication|contains|under|manifests",
    limit: 300,
  },
} as const;

type GraphScope = keyof typeof graphSettings;

type GraphRequest = {
  id?: unknown;
  scope?: unknown;
};

function isGraphScope(value: unknown): value is GraphScope {
  return value === "western" || value === "tcm";
}

export async function POST(request: Request) {
  let body: GraphRequest | null;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  if (typeof body.id !== "string" || body.id.trim().length === 0) {
    return NextResponse.json(
      { error: "Node id is required" },
      { status: 400 }
    );
  }

  if (!isGraphScope(body.scope)) {
    return NextResponse.json(
      { error: "Invalid graph scope" },
      { status: 400 }
    );
  }

  const id = body.id;
  const settings = graphSettings[body.scope];

  try {
    const graph = await withNeo4jSession(async (session) => {
      const result = await session.run(
        `
        MATCH (root)
        WHERE elementId(root) = $id
        CALL apoc.path.subgraphAll(root, {
          maxLevel: 1,
          relationshipFilter: $relationshipFilter,
          limit: $limit
        }) YIELD nodes, relationships
        WITH
          [node IN nodes | node {
            .*,
            label: labels(node)[0],
            id: elementId(node)
          }] AS nodes,
          [relationship IN relationships | relationship {
            .*,
            source: elementId(startNode(relationship)),
            target: elementId(endNode(relationship)),
            tlabel: labels(endNode(relationship))[0]
          }] AS links
        RETURN {
          rootId: $id,
          nodes: nodes,
          links: links
        } AS graph
        `,
        {
          id,
          relationshipFilter: settings.relationshipFilter,
          limit: settings.limit,
        }
      );

      return result.records[0]?.get("graph") ?? null;
    });

    if (!graph) {
      return NextResponse.json(
        { error: "Selected node not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(toJsonSafe(graph));
  } catch (error) {
    console.error("KG Explorer graph query failed:", error);

    return NextResponse.json(
      { error: "Graph query failed" },
      { status: 500 }
    );
  }
}
