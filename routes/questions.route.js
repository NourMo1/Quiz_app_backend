const express = require("express");
const questionController = require("../controllers/questions.controller");

const router = express.Router();

router
  .route("/")
  .get(questionController.getAllQuestions)
  .post(questionController.addQuestions)
  .delete(questionController.deleteAllQuestions)

module.exports = router