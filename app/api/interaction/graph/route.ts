import { NextResponse } from "next/server";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

type GraphRequest = {
  id1?: unknown;
  id2?: unknown;
};

const graphSettings = {
  drug: {
    maxLevel: 1,
    labelFilter: "+protein",
    leftBridge: "(a)--(p1:protein)",
    rightBridge: "(p2:protein)--(b)",
  },
  Formula: {
    maxLevel: 2,
    labelFilter: "+Herb|+protein",
    leftBridge: "(a)--(:Herb)--(p1:protein)",
    rightBridge: "(p2:protein)--(:Herb)--(b)",
  },
} as const;

type SupportedLabel = keyof typeof graphSettings;

function isSupportedLabel(value: unknown): value is SupportedLabel {
  return value === "drug" || value === "Formula";
}

class GraphNodeNotFoundError extends Error {}
class UnsupportedGraphNodeError extends Error {}

export async function POST(request: Request) {
  let body: GraphRequest;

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
    const data = await withNeo4jSession((session) =>
      session.executeRead(async (transaction) => {
        const labelResult = await transaction.run(
          `
          MATCH (first)
          WHERE elementId(first) = $id1
          MATCH (second)
          WHERE elementId(second) = $id2
          RETURN
            CASE
              WHEN first:drug THEN "drug"
              WHEN first:Formula THEN "Formula"
            END AS firstLabel,
            CASE
              WHEN second:drug THEN "drug"
              WHEN second:Formula THEN "Formula"
            END AS secondLabel
          `,
          { id1: body.id1, id2: body.id2 }
        );

        if (labelResult.records.length === 0) {
          throw new GraphNodeNotFoundError();
        }

        const firstLabel = labelResult.records[0].get("firstLabel");
        const secondLabel = labelResult.records[0].get("secondLabel");

        if (!isSupportedLabel(firstLabel) || !isSupportedLabel(secondLabel)) {
          throw new UnsupportedGraphNodeError();
        }

        const runExpansion = async (
          id: string,
          label: SupportedLabel
        ) => {
          const settings = graphSettings[label];
          const result = await transaction.run(
            `
            MATCH (n)
            WHERE elementId(n) = $id
            CALL apoc.path.subgraphAll(n, {
              maxLevel: $maxLevel,
              labelFilter: $labelFilter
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
              }] AS relationships
            RETURN {
              nodes: nodes,
              links: relationships
            } AS json
            `,
            {
              id,
              maxLevel: settings.maxLevel,
              labelFilter: settings.labelFilter,
            }
          );

          return result.records[0]?.get("json") ?? {
            nodes: [],
            links: [],
          };
        };

        const first = await runExpansion(body.id1 as string, firstLabel);
        const second = await runExpansion(body.id2 as string, secondLabel);

        const firstSettings = graphSettings[firstLabel];
        const secondSettings = graphSettings[secondLabel];
        const bridgeResult = await transaction.run(
          `
          MATCH ${firstSettings.leftBridge}--${secondSettings.rightBridge}
          WHERE elementId(a) = $id1
            AND elementId(b) = $id2
          RETURN
            elementId(p1) AS source,
            elementId(p2) AS target
          `,
          { id1: body.id1, id2: body.id2 }
        );

        const bridges = bridgeResult.records.map((record) => ({
          source: record.get("source"),
          target: record.get("target"),
          belongs: "common",
          tlabel: "protein",
        }));

        return {
          labels: [firstLabel, secondLabel],
          first,
          second,
          bridges,
        };
      })
    );

    return NextResponse.json(toJsonSafe(data));
  } catch (error) {
    if (error instanceof GraphNodeNotFoundError) {
      return NextResponse.json(
        { error: "Selected node not found" },
        { status: 404 }
      );
    }

    if (error instanceof UnsupportedGraphNodeError) {
      return NextResponse.json(
        { error: "Unsupported selected node type" },
        { status: 400 }
      );
    }

    console.error("Interaction graph query failed:", error);

    return NextResponse.json(
      { error: "Query failed" },
      { status: 500 }
    );
  }
}
