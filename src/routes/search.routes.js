const express = require("express");
const router = express.Router();
const prisma = require("../db/prisma");

router.get("/", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: "Query parameter q is required" });
    }

    const keyword = q.toLowerCase();

    // search projects
    const projects = await prisma.project.findMany({
      where: {
        OR: [
          { title: { contains: keyword } },
          { description: { contains: keyword } },
          { skills: { contains: keyword } }
        ]
      }
    });

    res.json({
      query: q,
      projects
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
