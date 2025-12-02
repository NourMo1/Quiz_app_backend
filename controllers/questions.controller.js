const Question = require('../models/question.model')
const { questions, answers } = require("../database/data");

// get all questions
const getAllQuestions = async (req, res) => {
  try {
    const questions = await Question.find({}, { __v: false });
    res.json({ status: "success", data: questions });
  } catch (error) {
    res.json({status: "error", data: null, message: error.message})
  }
} 

// Add questions
const addQuestions = async (req, res) => {
  try {
    const addedQuestions = await Question.insertMany({ questions, answers })
      res.status(201).json({
        status: "success",
        data: addedQuestions ,
        message: "Questions addedd successfully",
      });

  } catch (error) {
    res.json({ status: "error", data: null, message: error.message });
  }
}; 

// Delete all questions
const deleteAllQuestions = async (req, res) => {
  try {
    await Question.deleteMany()
    res.json({ status: "success", data: null, message: "Questions deleted successfully" });
  } catch (error) {
    res.json({ status: "error", data: null, message: error.message });
  }
}; 

module.exports = {
  getAllQuestions,
  addQuestions,
  deleteAllQuestions
}