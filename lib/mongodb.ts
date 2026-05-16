import { MongoClient, type Db } from "mongodb"
import mongoose from "mongoose"
import dns from "node:dns/promises"

const DB_NAME = "MongoNgoDB"

if (!process.env.MONGODB_URI) {
  throw new Error("Please add your Mongo URI to .env.local")
}

const uri = process.env.MONGODB_URI
const isSrvUri = uri.startsWith("mongodb+srv://")
const options = {
  // Prefer IPv4 in local dev environments where SRV/IPv6 DNS can be flaky.
  family: 4 as const,
  serverSelectionTimeoutMS: 10000,
}

if (isSrvUri) {
  // Follow Atlas querySrv workaround: set stable public DNS before connecting.
  dns.setServers(["1.1.1.1", "8.8.8.8"])
}

let client: MongoClient
let clientPromise: Promise<MongoClient>

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined
  var _mongoose: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null }
}

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect().catch((error) => {
      // Do not cache failed connection attempts; allow the next request to retry.
      global._mongoClientPromise = undefined
      throw error
    })
  }
  clientPromise = global._mongoClientPromise
} else {
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise

export async function getDatabase(): Promise<Db> {
  const client = await clientPromise
  return client.db(DB_NAME)
}

export async function connectToDatabase() {
  if (!global._mongoose) {
    global._mongoose = { conn: null, promise: null }
  }

  if (global._mongoose.conn) {
    return global._mongoose.conn
  }

  if (!global._mongoose.promise) {
    global._mongoose.promise = mongoose
      .connect(uri, { dbName: DB_NAME, family: 4, serverSelectionTimeoutMS: 10000 })
      .then((mongoose) => mongoose)
      .catch((error) => {
        // Clear cached failed promise so follow-up requests can retry.
        global._mongoose.promise = null
        throw error
      })
  }

  global._mongoose.conn = await global._mongoose.promise
  return global._mongoose.conn
}
