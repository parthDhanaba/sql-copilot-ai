require("dotenv").config();

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

console.log("URI Loaded:", uri ? "YES ✅" : "NO ❌");

async function test() {
  try {
    const client = new MongoClient(uri);

    await client.connect();

    console.log("✅ Connected Successfully!");

    await client.close();
  } catch (err) {
    console.error(err);
  }
}

test();