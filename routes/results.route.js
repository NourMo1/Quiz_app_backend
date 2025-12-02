const express = require("express");
const resultController = require("../controllers/results.controller");

const router = express.Router();

router
  .route("/")
  .get(resultController.getAllResults)
  .post(resultController.storeResults)
  .delete(resultController.deleteAllResults);

module.exports = router