const { WebSocketServer } = require("ws");
const wss = new WebSocketServer({ port: process.env.PORT || 8080 });
wss.on("connection", ws => {
  ws.on("message", data => {
    for (const c of wss.clients)
      if (c !== ws && c.readyState === 1) c.send(data.toString());
  });
});
