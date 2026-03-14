const express = require("express");
const amqp = require("amqplib");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Remplace par tes infos AlwaysData (ou utilise .env en production)
const RABBIT_URL = process.env.RABBIT_URL || "amqp://cc1-laravel_rabbit:winnersultra@rabbitmq-cc1-laravel.alwaysdata.net:5672/cc1-laravel_rabbit";
const QUEUE = "order_created";

let channel;

async function initRabbit() {
  const conn = await amqp.connect(RABBIT_URL);
  channel = await conn.createChannel();

  // durable => la queue survit au redémarrage
  await channel.assertQueue(QUEUE, { durable: true });

  console.log("✅ RabbitMQ OK. Queue prête:", QUEUE);
}

app.post("/orders", async (req, res) => {
  try {
    const { email, total } = req.body;

    // 1) création commande (simulation)
    const order = {
      orderId: Date.now(),
      email,
      total,
      createdAt: new Date().toISOString(),
    };

    // 2) publier événement dans RabbitMQ
    const payload = Buffer.from(JSON.stringify(order));

    // persistent => message persistant
    channel.sendToQueue(QUEUE, payload, { persistent: true });

    // 2.1) notifier l'admin-ui (optionnel mais cool pour le dashboard)
    try {
      await axios.post(`http://localhost:4000/api/published/${QUEUE}`);
    } catch (e) {
      // on ignore si l'admin-ui est éteint
    }

    // 3) réponse immédiate
    res.status(201).json({
      message: "Commande créée. Email sera envoyé en arrière-plan.",
      order,
    });
  } catch (err) {
    console.error("❌ Error /orders:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

initRabbit()
  .then(() => {
    app.listen(3000, () => console.log("🚀 orders-api sur http://localhost:3000"));
  })
  .catch((e) => {
    console.error("❌ RabbitMQ init failed:", e.message);
    process.exit(1);
  });
