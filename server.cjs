const http = require("node:http");
const fs = require("node:fs");
const html = fs.readFileSync("dist/index.html");
http
  .createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(html);
  })
  .listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173"));
