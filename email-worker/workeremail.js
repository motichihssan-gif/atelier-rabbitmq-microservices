const amqp = require("amqplib");

// ✅ Remplace par tes infos AlwaysData
const RABBIT_URL = process.env.RABBIT_URL || "amqp://cc1-laravel_rabbit:winnersultra@rabbitmq-cc1-laravel.alwaysdata.net:5672/cc1-laravel_rabbit";

const QUEUE = "order_created";

async function start() {
  const conn = await amqp.connect(RABBIT_URL);
  const channel = await conn.createChannel();

  await channel.assertQueue(QUEUE, { durable: true });

  // traite 1 msg à la fois (simple et propre)
  channel.prefetch(1);

  console.log("📩 email-worker prêt. En attente...");

  channel.consume(
    QUEUE,
    async (msg) => {
      if (!msg) return;

      try {
        const order = JSON.parse(msg.content.toString());

        // ✅ ici tu mettras nodemailer en vrai
        console.log("✉️ Envoi email (simulé) pour:", order.orderId, "->", order.email);

        // simulation de latence
        await new Promise((r) => setTimeout(r, 1500));

        console.log("✅ Email envoyé (simulé) pour:", order.orderId);

        // ACK => message supprimé de la queue
        channel.ack(msg);
      } catch (e) {
        console.error("❌ Worker error:", e.message);

        // remet le msg dans la queue
        channel.nack(msg, false, true);
      }
    },
    { noAck: false }
  );
}

start().catch((e) => {
  console.error("❌ Worker failed:", e.message);
  process.exit(1);
});
