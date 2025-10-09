const jsonServer = require("json-server");
const axios = require("axios");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.get("/", (req, res) => {
  res.send("✅ Custom server is running");
});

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
server.get("/search", (req, res) => {
  const query = req.query.q?.toLowerCase();
  const db = router.db; // lowdb instance
  const items = db.get("items").value(); // assuming your data is under "items"

  const results = items.filter((item) => {
    return (
      item.title?.toLowerCase().includes(query) ||
      item.name?.toLowerCase().includes(query) ||
      item.place?.toLowerCase().includes(query) ||
      item.info?.toLowerCase().includes(query)
    );
  });

  res.json(results);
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
