const express = require("express");
const jwt = require("jsonwebtoken");
const { calculateCampaignROI } = require("../logic/campaignROI");

const router = express.Router();

function auth(req, res, next) {
  const token = req.headers.authorization?.spilt(" ")[1];
  if (!token) return res.sendStatus(401);

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.sendStatus(401);
  }
}

router.post("/campaign-roi", auth, (req, res) => {
  const result = calculateCampaignROI(req.body);
  res.json(result);
});

module.exports = router;
