import { mongo } from "mongoose";

const MongoClient = mongo.MongoClient;

// MongoDB connection string
const mongo_url = "mongodb+srv://root:root@completedatabase.hbj1w.mongodb.net/?retryWrites=true&w=majority&appName=completedatabase";

let _db;

// Function to connect to MongoDB
export const mongoconnect = (callback) => {
  MongoClient.connect(mongo_url, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(client => {
      console.log("Connected to MongoDB");
      _db = client.db('completedatabase'); // Set the database instance
      callback(); // Call the provided callback
    })
    .catch(err => {
      console.log('Error while connecting to MongoDB:', err);
      throw err;
    });
};

// Function to get the database instance
export const getDB = () => {
  if (!_db) {
    throw new Error('MongoDB is not connected');
  }
  return _db;
};
