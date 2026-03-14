const amqp = require("amqplib");

// ✅ Remplace par tes infos AlwaysData
const RABBIT_URL = "amqp://cc1-laravel_rabbit:winnersultra@rabbitmq-cc1-laravel.alwaysdata.net:5672/cc1-laravel_rabbit";

async function peekQueue(queueName) {
  try {
    const conn = await amqp.connect(RABBIT_URL);
    const channel = await conn.createChannel();

    // Vérifier que la queue existe
    const info = await channel.checkQueue(queueName);
    console.log(`\n📊 Queue Info: ${queueName}`);
    console.log(`   Messages en attente: ${info.messageCount}`);
    console.log(`   Consommateurs actifs: ${info.consumerCount}`);

    // Lire les premiers messages (sans les supprimer)
    if (info.messageCount > 0) {
      console.log(`\n📩 Aperçu des messages:`);
      for (let i = 0; i < Math.min(5, info.messageCount); i++) {
        const msg = await channel.get(queueName, { noAck: false });
        if (msg) {
          const content = JSON.parse(msg.content.toString());
          console.log(`   [${i + 1}] Order ID: ${content.orderId}, Email: ${content.email}`);
          // Remettre le message dans la queue
          channel.nack(msg, false, true);
        }
      }
    } else {
      console.log(`\n✅ Queue vide`);
    }

    await conn.close();
  } catch (e) {
    console.error("❌ Erreur peek:", e.message);
    process.exit(1);
  }
}

// Utilisation
peekQueue("order_created");
