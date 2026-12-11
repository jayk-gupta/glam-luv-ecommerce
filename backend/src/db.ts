import mongoose from "mongoose";

// The connection is remembered here, so requests that reach the same running
// instance reuse it instead of opening a new one every time.
let connection: Promise<typeof mongoose> | null = null;

export function connectDB() {
  if (!connection) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      return Promise.reject(new Error("MONGODB_URI is not set"));
    }
    connection = mongoose
      // dbName picks the database, even if the URI doesn't name one
      // (without it, MongoDB would silently use an empty one called "test").
      .connect(uri, { dbName: "GlamLuv", serverSelectionTimeoutMS: 5000 })
      .catch((err) => {
        // Forget the failed attempt so the next request can try again.
        connection = null;
        throw err;
      });
  }
  return connection;
}
