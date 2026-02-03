const express = require("express");
const cors = require("cors");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Me API Playground is running"
  });
});  
const profileRoutes = require("./routes/profile.routes");

app.use("/api/profile", profileRoutes);
const projectRoutes = require("./routes/project.routes");
app.use("/api/projects", projectRoutes); 
const skillsRoutes = require("./routes/skills.routes");
app.use("/api/skills", skillsRoutes);
const searchRoutes = require("./routes/search.routes");
app.use("/api/search", searchRoutes);



const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
