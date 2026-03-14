// config.js - Configuration centralisée RabbitMQ

// ⚠️ REMPLACE CES VALEURS PAR TES CREDENTIALS ALWAYSDATA

const config = {
  // === RabbitMQ Configuration ===
  rabbitmq: {
    username: "fs2032026",           // ← TON USERNAME AlwaysData
    password: "pass",                // ← TON PASSWORD (encode @ en %40)
    host: "rabbitmq-fs2032026.alwaysdata.net", // ← TON HOST
    port: 5672,
    vhost: "bdd",                    // ← TA BASE DONNEES
  },

  // === Queue Names ===
  queues: {
    orderCreated: "order_created",
  },

  // === API Configuration ===
  api: {
    port: process.env.API_PORT || 3000,
    env: process.env.API_ENV || "development",
  },

  // === Admin UI Configuration ===
  admin: {
    port: process.env.ADMIN_PORT || 4000,
  },
};

// === Helper: Construire RABBIT_URL ===
function getRabbitURL() {
  const { username, password, host, port, vhost } = config.rabbitmq;
  return `amqp://${username}:${password}@${host}:${port}/${vhost}`;
}

// === Helper: Construire RABBIT_URL (AMQPS - SSL/TLS) ===
function getRabbitURLSecure() {
  const { username, password, host, vhost } = config.rabbitmq;
  // Si tu utilises AMQPS (port 5671 ou 15671)
  return `amqps://${username}:${password}@${host}/${vhost}`;
}

module.exports = {
  config,
  getRabbitURL,
  getRabbitURLSecure,
};
