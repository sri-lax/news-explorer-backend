const jsonServer = require("json-server");
const axios = require("axios");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

server.use(middlewares);

// 🔍 Proxy NewsAPI search
server.get("/search", async (req, res) => {
  const query = req.query.q;
  try {
    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: query,
        language: "en",
        sortBy: "publishedAt",
        pageSize: 100,
        apiKey: "97dafd9b68384e6ca403f8b6168c3905",
      },
    });
    res.json(response.data);
  } catch (error) {
    console.error("Search error:", error.message);
    res.status(500).json({ error: "Failed to fetch articles" });
  }
});

server.use(router);

server.listen(process.env.PORT || 3001, () => {
  console.log("JSON Server is running");
});
