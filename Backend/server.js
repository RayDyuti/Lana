import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from 'body-parser';
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import User from "./models/userModel.js";
import { mongoconnect, getDB } from './utils/databaseUtil.js';
import FetchDataFromCurrentSet from './controller/currentsetcontroller.js';
import sharedList from "./sharedcurrentset.js";
import { handleRequest ,handleWordRequest} from "./controller/objrecognitioncontroller.js";

const app = express();
const port = 3000;

// CORS Configuration
app.use(cors({
  origin: 'http://localhost:5173', // Allow only requests from this frontend
  methods: ['GET', 'POST'], // Allow specific HTTP methods
  allowedHeaders: ['Content-Type'], // Allow specific headers
}));

// Middleware to parse incoming requests
app.use(express.json());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Root route
app.get('/', async (req, res) => {
  res.send("Welcome to the API!");
});

// Register route
app.post('/register', async (req, res) => {
  const body = { 
      ...req.body, 
      createdAt: new Date(), 
      flashcardSeen: 0, 
      quizTaken: 0 
  };

  try {
      const db = getDB();
      const userSet = db.collection('Userset');
      const result = await userSet.insertOne(body);

      res.status(201).json({
          message: 'User registered successfully',
          userId: result.insertedId,
      });
  } catch (error) {
      console.error('Error during registration:', error.message);
      res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Login route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
      const db = getDB();
      const userSet = db.collection('Userset');
      const user = await userSet.findOne({ email });

      if (!user) {
          return res.status(404).json({ message: "Invalid credentials or user not found" });
      }

      if (user.password !== password) {
          return res.status(401).json({ message: "Invalid credentials" });
      }

      return res.status(200).json({ message: "Success", userId: user._id });
  } catch (error) {
      console.error("Error during login:", error.message);
      return res.status(500).json({ message: "Internal Server Error" });
  }
});

// User details route
app.get("/user/:id", async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (err) {
      console.log(err.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

// Flashcard route
app.post('/flashcard', async (req, res) => {
  try {
    await FetchDataFromCurrentSet(req, res);
    res.status(200).json({ 
      message: 'Data successfully fetched.', 
      data: sharedList 
    });
  } catch (error) {
    console.error('Error in /api/fetchCurrentSet:', error);
    res.status(500).json({ error: 'Failed to fetch current set data.' });
  }
});

app.get('/')
// Object recognition route
app.post('/Object', async (req, res) => {
  try {
    console.log("Pahuchal baani");
    await handleRequest(req, res);
    res.status(200).json({ message: 'Success' });
  } catch (error) {
    console.error('Error in handleRequest:', error);
    res.status(500).json({ error: 'Failed to process object recognition.' });
  }
});

app.post('/handleWordRequest', async (req, res) => {
  console.log("Received request for word recognition");

  try {
    // Call the handler; ensure it handles the response completely
    await handleWordRequest(req, res);
    console.log("Processed successfully in handleWordRequest");
    res.status(200).json({ message: 'Success' });
    // Do NOT send another response here if the handler already sends one
  } catch (error) {
    console.error('Error in handleWordRequest:', error);

    // Send error response only if no response was already sent
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to process Word recognition.' });
    }
  }
});


// Connect to MongoDB and start server
mongoconnect(() => {
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
});
