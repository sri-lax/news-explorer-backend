const jsonServer = require("json-server");
const axios = require("axios");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

// ✅ Enable CORS
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

server.options("*", (req, res) => res.sendStatus(200));
server.use(middlewares);

// ✅ Custom /search route
server.get("/search", async (req, res) => {
  const query = req.query.q;
  try {
    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: query,
        language: "en",
        sortBy: "publishedAt",
        pageSize: 100,
        apiKey: process.env.NEWS_API_KEY || "your-api-key",
      },
    });
    res.json(response.data);
  } catch (error) {
    console.error("Search error:", error.message);
    res.status(500).json({ error: "Failed to fetch articles" });
  }
});

// ✅ Mount JSON Server router
server.use(router);

// ✅ Catch-all 404 AFTER router
server.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

server.listen(process.env.PORT || 3001, () => {
  console.log("JSON Server is running");
});
