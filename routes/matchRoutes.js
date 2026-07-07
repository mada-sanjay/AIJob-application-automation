const express =
require("express");

const router =
express.Router();

const {
 getMatchedJobs
}
=
require("../controllers/matchController");

router.get(
 "/:userId",
 getMatchedJobs
);

module.exports =
router;