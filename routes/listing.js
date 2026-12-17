const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

const listingController = require("../controllers/listing.js");

// ----------INDEX ROUTE----------
router.get("/", wrapAsync(listingController.index));

// New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);

// ---------ADD NEW USER----------
router.post(
  "/",
  validateListing,
  wrapAsync(listingController / listingController.addNewUser),
);

//---------- Specific Info----------
router.get("/:id", wrapAsync(listingController.showRoute));

//---------- EDIT A listing----------
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.showRoute),
);

// ----------UPDATE LISTING ROUTE----------
router.put(
  "/:id",
  validateListing,
  isOwner,
  wrapAsync(listingController.updateRoute),
);
// ----------DELETE ROUTE----------
router.delete(
  "/:id",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.deleteRoute),
);

module.exports = router;
