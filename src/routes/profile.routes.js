const express = require("express");
const router = express.Router();
const prisma = require("../db/prisma");

// CREATE profile
router.post("/", async (req, res) => {
  try {
    const { name, email, education, github, linkedin, portfolio } = req.body;

    const profile = await prisma.profile.create({
      data: {
        name,
        email,
        education,
        github,
        linkedin,
        portfolio
      }
    });

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/", async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;
