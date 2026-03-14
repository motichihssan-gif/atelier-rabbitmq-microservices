const express = require("express");
const amqp = require("amqplib");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ====== RabbitMQ config ======
const USERNAME = "cc1-laravel_rabbit";
const PASSWORD = "winnersultra";
const HOST = "rabbitmq-cc1-laravel.alwaysdata.net";
const VHOST = "cc1-laravel_rabbit";
const RABBIT_URL = process.env.RABBIT_URL || `amqp://${USERNAME}:${PASSWORD}@${HOST}:5672/${VHOST}`;

const QUEUES = ["order_created"];

// totalPublished sert à calculer "consommés"
const totalPublished = Object.fromEntries(QUEUES.map((q) => [q, 0]));

let conn, channel;

async function initRabbit() {
  conn = await amqp.connect(RABBIT_URL);
  channel = await conn.createChannel();

  for (const q of QUEUES) {
    await channel.assertQueue(q, { durable: true });
  }

  console.log("✅ admin-ui connecté à RabbitMQ");
}

// === API: l'orders-api appelle ça à chaque sendToQueue ===
app.post("/api/published/:q", (req, res) => {
  const q = req.params.q;
  if (!QUEUES.includes(q)) return res.status(404).json({ error: "Queue inconnue" });

  totalPublished[q] += 1;
  res.json({ ok: true, queue: q, totalPublished: totalPublished[q] });
});

// === API: état (Ready + Consommés) ===
app.get("/api/queues", async (_req, res) => {
  try {
    const results = [];

    for (const q of QUEUES) {
      const info = await channel.checkQueue(q); // messageCount = ready
      const ready = info.messageCount;
      const published = totalPublished[q];
      const consumed = Math.max(0, published - ready);

      results.push({ name: q, ready, consumed });
    }

    res.json({ queues: results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// === UI ===
app.get("/", (_req, res) => {
  res.type("html").send(`
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>RabbitMQ Mini UI</title>
  <style>
    body{font-family:Arial;margin:24px}
    table{border-collapse:collapse;min-width:520px}
    th,td{border:1px solid #ddd;padding:10px}
    th{background:#f5f5f5;text-align:left}
    button{padding:6px 10px;cursor:pointer}
  </style>
</head>
<body>
  <h2>RabbitMQ Mini UI (AlwaysData)</h2>
  <button onclick="loadQueues()">Rafraîchir</button>
  <br/><br/>

  <table>
    <thead>
      <tr>
        <th>Queue</th>
        <th>Messages Ready</th>
      </tr>
    </thead>
    <tbody id="tbody"></tbody>
  </table>

<script>
async function loadQueues(){
  const r = await fetch('/api/queues');
  const data = await r.json();
  const tbody = document.getElementById('tbody');
  tbody.innerHTML = '';

  (data.queues || []).forEach(q => {
    const tr = document.createElement('tr');
    tr.innerHTML = \`
      <td>\${q.name}</td>
      <td>\${q.ready}</td>
    \`;
    tbody.appendChild(tr);
  });
}

loadQueues();
</script>
</body>
</html>
  `);
});

initRabbit()
  .then(() => app.listen(4000, () => console.log("🚀 admin-ui sur http://localhost:4000")))
  .catch((e) => {
    console.error("❌ admin-ui init failed:", e.message);
    process.exit(1);
  });
