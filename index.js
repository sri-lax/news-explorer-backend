const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

// ✅ CORS headers — place this FIRST
server.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});
server.options("*", (req, res) => res.sendStatus(200));

// ✅ Default middleware
server.use(middlewares);

// ✅ Custom route
server.get("/search", (req, res) => {
  const query = req.query.q?.toLowerCase();
  const db = router.db;
  const items = db.get("items").value();

  const results = items.filter(
    (item) =>
      items.title?.toLowerCase().includes(query) ||
      items.name?.toLowerCase().includes(query) ||
      items.place?.toLowerCase().includes(query) ||
      items.info?.toLowerCase().includes(query)
  );

  res.json(results);
});

// ✅ Mount JSON Server router
server.use(router);

// ✅ Catch-all 404
server.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ✅ Start server
server.listen(process.env.PORT || 3001, () => {
  console.log("JSON Server is running");
});
