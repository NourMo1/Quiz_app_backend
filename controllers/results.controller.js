const Result = require('../models/result.model')

// get all results
const getAllResults = async (req, res) => {
  try {
    const results = await Result.find({}, {__v: false})
    res.json({ status: "success", data: results });
  } catch (error) {
    res.json({ status: "error", data: null, message: error.message });
  }
}

// get all results
const storeResults = async (req, res) => {
  try {
    const { username, results, attemps, points, flag } = req.body
    if (!username && !results) {
      throw new Error("Data is required")
    }
    await Result.create({ username, results, attemps, points, flag });
    res.status(200).json({ status: "success", data: null, message: "Result saved successfully" });
  } catch (error) {
    res.json({ status: "error", data: null, message: error.message });
  }
}

// Delete all results
const deleteAllResults = async (req, res) => {
  try {
    await Result.deleteMany()
    res.json({ status: "success", data: null, message: "Results deleted successfully" });
  } catch (error) {
    res.json({ status: "error", data: null, message: error.message });
  }
}

module.exports = {
  getAllResults,
  storeResults,
  deleteAllResults
}