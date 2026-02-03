const express = require("express");
const router = express.Router();
const prisma = require("../db/prisma");

// CREATE project
router.post("/", async (req, res) => {
  try {
    const { title, description, skills, github, live } = req.body;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        skills: skills.toLowerCase(),
        github,
        live
      }
    });

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET projects (with optional skill filter)
router.get("/", async (req, res) => {
  try {
    const { skill } = req.query;

    let projects;

    if (skill) {
      projects = await prisma.project.findMany({
        where: {
          skills: {
            contains: skill.toLowerCase()
          }
        }
      });
    } else {
      projects = await prisma.project.findMany();
    }

    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
