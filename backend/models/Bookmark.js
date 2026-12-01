
const mongoose = require("mongoose");

const bookmarkSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  url: {
    type: String,
    required: true
  },

  description: {
    type: String,
    default: ""
  },

  category: {
    type: String,
    default: "Uncategorized"
  },

  keywords: {
    type: [String],
    default: []
  },

  favourite: {
    type: Boolean,
    default: false
  }

}, { timestamps: true });

module.exports = mongoose.model("Bookmark", bookmarkSchema);
