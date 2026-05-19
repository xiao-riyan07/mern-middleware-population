// app.js

const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");

const logger = require("./middleware/logger");
const postsRouter = require("./routes/posts");

const User = require("./models/User");
const Post = require("./models/Post");

const app = express();

const port = 3000;

// CONNECT MONGODB

mongoose
  .connect("mongodb://127.0.0.1:27017/mern_middleware_population")

  .then(() => {
    console.log("Connected to MongoDB");
  })

  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// MIDDLEWARE

app.use(express.json());

app.use(morgan("dev"));

app.use(logger);

// ROUTES

app.use("/posts", postsRouter);

// SEED DATA

const seedData = async () => {
  try {
    const existingUsers = await User.find();

    if (existingUsers.length === 0) {
      // CREATE USERS

      const user1 = new User({
        username: "john_doe",
        email: "john.doe@example.com",
      });

      const user2 = new User({
        username: "jane_smith",
        email: "jane.smith@example.com",
      });

      await user1.save();
      await user2.save();

      // CREATE POSTS

      const post1 = new Post({
        title: "First Post",
        content: "This is the first post.",
        author: user1._id,
      });

      const post2 = new Post({
        title: "Second Post",
        content: "This is the second post.",
        author: user2._id,
      });

      await post1.save();
      await post2.save();

      console.log("Seed data created successfully.");
    } else {
      console.log("Seed data already exists. Skipping seed operation.");
    }
  } catch (err) {
    console.error("Error seeding data:", err);
  }
};

seedData();

// START SERVER

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
