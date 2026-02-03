const express = require("express");
const router = express.Router();
const prisma = require("../db/prisma");

// GET top skills
router.get("/top", async (req, res) => {
  try {
    const projects = await prisma.project.findMany();

    const skillCount = {};

    projects.forEach(project => {
      const skills = project.skills.split(",");
      skills.forEach(skill => {
        const s = skill.trim();
        skillCount[s] = (skillCount[s] || 0) + 1;
      });
    });

    const sortedSkills = Object.entries(skillCount)
      .sort((a, b) => b[1] - a[1])
      .map(item => item[0]);

    res.json(sortedSkills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
