const mongoose = require('mongoose')

const resultSchema = new mongoose.Schema({
  username: {
    type: String,
    default: "",
  },
  results: {
    type: Array,
    default: [],
  },
  attemps: {
    type: Number,
    default: 0,
  },
  points: {
    type: Number,
    default: 0,
  },
  flag: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Result', resultSchema)