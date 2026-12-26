import { MongoClient, type Db } from "mongodb";

// 개발 모드의 핫 리로드마다 새 연결이 만들어지지 않도록 전역에 캐시한다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }

  const dbName = process.env.MONGODB_DB ?? "linknamu";
  return globalForMongo._mongoClientPromise.then((client) => client.db(dbName));
}
