import { NextResponse } from "next/server";
import neo4j from "neo4j-driver";
import { toJsonSafe, withNeo4jSession } from "@/lib/neo4j";

export const runtime = "nodejs";

const PAGE_SIZE = 25;

const categorySettings = {
  drug: { label: "drug", orderBy: "Name" },
  protein: { label: "protein", orderBy: "Gene_Name" },
  symptom: { label: "symptom", orderBy: "SE_Name" },
  Disease: { label: "Disease", orderBy: "Disease_name" },
  Herb: { label: "Herb", orderBy: "Herb_ID" },
  Herb_ingredient: {
    label: "Herb_ingredient",
    orderBy: "Ingredient_id",
  },
  Formula: { label: "Formula", orderBy: "Formula_name" },
  Symptom: { label: "Symptom", orderBy: "Symptom_name" },
  TCM_symptom: { label: "TCM_symptom", orderBy: "Node_id" },
  Syndrome: { label: "Syndrome", orderBy: "Node_id" },
} as const;

type RecordCategory = keyof typeof categorySettings;

function isRecordCategory(value: string | null): value is RecordCategory {
  return (
    value !== null &&
    Object.prototype.hasOwnProperty.call(categorySettings, value)
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const rawPage = searchParams.get("page");

  if (!isRecordCategory(category)) {
    return NextResponse.json(
      { error: "Invalid record category" },
      { status: 400 }
    );
  }

  if (rawPage === null || !/^\d+$/.test(rawPage)) {
    return NextResponse.json(
      { error: "Invalid page" },
      { status: 400 }
    );
  }

  const page = Number(rawPage);
  const offset = page * PAGE_SIZE;

  if (!Number.isSafeInteger(page) || !Number.isSafeInteger(offset)) {
    return NextResponse.json(
      { error: "Invalid page" },
      { status: 400 }
    );
  }

  const settings = categorySettings[category];

  try {
    const items = await withNeo4jSession(async (session) => {
      const result = await session.run(
        `
        MATCH (node:${settings.label})
        RETURN
          elementId(node) AS id,
          labels(node)[0] AS label,
          properties(node) AS properties
        ORDER BY node.${settings.orderBy}
        SKIP $offset
        LIMIT $pageSize
        `,
        {
          offset: neo4j.int(offset),
          pageSize: neo4j.int(PAGE_SIZE),
        }
      );

      return result.records.map((record) => ({
        ...record.get("properties"),
        id: record.get("id"),
        label: record.get("label"),
      }));
    });

    return NextResponse.json(
      toJsonSafe({
        items,
        page,
        pageSize: PAGE_SIZE,
      })
    );
  } catch (error) {
    console.error("KG Explorer records query failed:", error);

    return NextResponse.json(
      { error: "Records query failed" },
      { status: 500 }
    );
  }
}
