import neo4j, { Driver, Session } from "neo4j-driver";

let driver: Driver | null = null;

export function getNeo4jDriver(): Driver {
  if (driver) {
    return driver;
  }

  const uri = process.env.NEO4J_URI;
  const username = process.env.NEO4J_USERNAME;
  const password = process.env.NEO4J_PASSWORD;

  if (!uri || !username || !password) {
    throw new Error("Neo4j environment variables are missing.");
  }

  driver = neo4j.driver(
    uri,
    neo4j.auth.basic(username, password)
  );

  return driver;
}

export function getNeo4jDatabase(): string {
  return process.env.NEO4J_DATABASE || "all-medicine";
}

export function getNeo4jSession(): Session {
  return getNeo4jDriver().session({
    database: getNeo4jDatabase(),
    defaultAccessMode: neo4j.session.READ,
  });
}

export async function withNeo4jSession<T>(
  work: (session: Session) => Promise<T>
): Promise<T> {
  let session: Session | null = null;

  try {
    session = getNeo4jSession();
    return await work(session);
  } finally {
    if (session) {
      await session.close();
    }
  }
}

export function toJsonSafe(value: unknown): unknown {
  if (neo4j.isInt(value)) {
    return value.inSafeRange() ? value.toNumber() : value.toString();
  }

  if (
    neo4j.isPoint(value) ||
    neo4j.isDuration(value) ||
    neo4j.isLocalTime(value) ||
    neo4j.isTime(value) ||
    neo4j.isDate(value) ||
    neo4j.isLocalDateTime(value) ||
    neo4j.isDateTime(value)
  ) {
    return value.toString();
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (Array.isArray(value)) {
    return value.map(toJsonSafe);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, toJsonSafe(item)])
    );
  }

  return value;
}
