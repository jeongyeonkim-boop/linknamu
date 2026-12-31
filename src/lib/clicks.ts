import "server-only";
import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

// 개발 중 핫 리로드로 연결이 계속 늘어나지 않도록 클라이언트를 재사용합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

function getClient(uri: string) {
  globalForMongo.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo.mongoClient;
}

/** 링크 클릭 수를 1 올립니다. 실패해도 방문자의 이동에는 영향을 주지 않습니다. */
export async function recordClick(linkId: string) {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("MONGODB_URI가 없어 클릭 수를 기록하지 않았습니다.");
    return;
  }

  try {
    await getClient(uri)
      .db(process.env.MONGODB_DB || "linknamu")
      .collection<ClickDoc>("clicks")
      .updateOne(
        { _id: linkId },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
  } catch (error) {
    console.error("클릭 수 기록 실패:", error);
  }
}
