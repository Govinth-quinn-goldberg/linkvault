// const express=require("express");
// const cors=require("cors");
// const app=express();
// app.use(cors());
// app.use(express.json());
// app.get("/",(req,res)=>{
//     res.send("Linkvault api is running");
// });
// app.listen(5000,()=>{
//     console.log("server running on port 5000");
// });
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Bookmark = require("./models/Bookmark");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected!"))
  .catch((error) => console.log(error));

// Test route
app.get("/", (req, res) => {
  res.send("LinkVault API is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.post("/api/bookmarks", async (req, res) => {
  try {
    const bookmark = new Bookmark(req.body);

    const savedBookmark = await bookmark.save();

    res.status(201).json(savedBookmark);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/api/bookmarks", async (req, res) => {
  try {
    const bookmarks = await Bookmark.find();

    res.status(200).json(bookmarks);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/api/bookmarks/:id", async (req, res) => {
  try {
    const updatedBookmark = await Bookmark.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBookmark) {
      return res.status(404).json({ message: "Bookmark not found" });
    }

    res.status(200).json(updatedBookmark);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete("/api/bookmarks/:id", async (req, res) => {
  try {
    const deletedBookmark = await Bookmark.findByIdAndDelete(
      req.params.id
    );

    if (!deletedBookmark) {
      return res.status(404).json({ message: "Bookmark not found" });
    }

    res.status(200).json({ message: "Bookmark deleted successfully" });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
