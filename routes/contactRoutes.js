const express = require("express");
const router = express.Router();
const {
  getContact,
  getIndividualContact,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");
const validateToken = require("../middleware/validateTokenHandler");

router.use(validateToken);

//Get all contact
router.route("/").get(getContact).post(createContact);

//Get individual contact
router
  .route("/:id")
  .get(getIndividualContact)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;
