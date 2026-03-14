# 🎯 Améliorations Futures - Atelier 6

## 📝 À faire après la version de base

### Niveau 1 : Facile ⭐

- [ ] **Ajouter des logs plus détaillés**
  ```javascript
  // Ajouter timestamps et niveaux de severité
  console.log(`[${new Date().toISOString()}] ✉️ Email envoyé`);
  ```

- [ ] **Implémenter un dashboard de monitoring**
  - Graphiques du nombre de messages
  - Historique des commandes
  - Statut en temps réel

- [ ] **Ajouter validation des emails**
  ```bash
  npm install email-validator
  ```

- [ ] **Limiter le débit (Rate Limiting)**
  ```bash
  npm install express-rate-limit
  ```
  ```javascript
  const rateLimit = require("express-rate-limit");
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
  });
  app.use(limiter);
  ```

---

### Niveau 2 : Moyen ⭐⭐

- [ ] **Envoyer des vrais emails avec Nodemailer**
  ```bash
  npm install nodemailer
  ```
  ```javascript
  const nodemailer = require("nodemailer");
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    auth: {
      user: "your-email@gmail.com",
      pass: "your-password"
    }
  });
  
  await transporter.sendMail({
    from: "no-reply@boutique.com",
    to: order.email,
    subject: "Confirmation de commande",
    html: `<h1>Merci pour votre commande #${order.orderId}</h1>`
  });
  ```

- [ ] **Ajouter une base de données (MongoDB/PostgreSQL)**
  - Stocker les commandes
  - Garder l'historique des emails envoyés
  - Tracker le statut des commandes

- [ ] **Implémenter des Queues supplémentaires**
  ```javascript
  // Pour les SMS, push notifications, etc.
  const QUEUES = {
    email: "order_created_email",
    sms: "order_created_sms",
    push: "order_created_push"
  };
  ```

- [ ] **Ajouter l'authentification (JWT)**
  ```bash
  npm install jsonwebtoken
  ```

---

### Niveau 3 : Avancé ⭐⭐⭐

- [ ] **Dead Letter Queue (DLQ)**
  - Messages qui échouent après X tentatives
  - Gestion des erreurs robuste

  ```javascript
  await channel.assertQueue("order_created_dlq", { durable: true });
  
  // Envoyer vers DLQ après 3 tentatives
  if (msg.fields.redelivered && redeliveryCount > 3) {
    channel.sendToQueue("order_created_dlq", msg.content);
    channel.ack(msg);
  }
  ```

- [ ] **Transactions RabbitMQ**
  ```javascript
  channel.txSelect();
  channel.sendToQueue(QUEUE, payload);
  channel.txCommit();
  ```

- [ ] **Scaling : plusieurs workers en parallèle**
  ```bash
  # Lancer plusieurs instances
  node worker1.js &
  node worker2.js &
  node worker3.js &
  ```

- [ ] **Health Check Endpoints**
  ```javascript
  app.get("/health", (req, res) => {
    res.json({ status: "OK", timestamp: new Date() });
  });
  ```

- [ ] **Metrics avec Prometheus**
  ```bash
  npm install prom-client
  ```

---

### Niveau 4 : Expert ⭐⭐⭐⭐

- [ ] **Déployer sur Heroku/Render/Railway**
  - CI/CD avec GitHub Actions
  - Tests automatisés

- [ ] **Dockeriser le projet**
  ```dockerfile
  FROM node:18-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm install
  COPY . .
  CMD ["npm", "start"]
  ```

- [ ] **Kubernetes Deployment**
  - Orchestration des microservices
  - Auto-scaling
  - Load balancing

- [ ] **Event Sourcing**
  - Enregistrer tous les événements
  - Replay des événements

- [ ] **Saga Pattern**
  - Transactions distribuées
  - Compensation en cas d'erreur

---

## 🔧 Quick Wins (Rapides)

### Améliorer les Logs
```javascript
// utils/logger.js
function log(level, message, data = {}) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${level}: ${message}`, data);
}

module.exports = { log };
```

### Ajouter des Métrics
```javascript
// metrics.js
const metrics = {
  ordersCreated: 0,
  emailsSent: 0,
  emailsFailed: 0
};

app.get("/metrics", (req, res) => {
  res.json(metrics);
});
```

### Retry Logic
```javascript
// utils/retry.js
async function retry(fn, maxAttempts = 3, delay = 1000) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i === maxAttempts - 1) throw e;
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
```

---

## 📚 Ressources pour aller plus loin

- [RabbitMQ Patterns](https://www.rabbitmq.com/tutorials/tutorial-six-javascript.html)
- [AMQP Concepts](https://www.rabbitmq.com/amqp-concepts.html)
- [Microservices Best Practices](https://microservices.io/)
- [Node.js Performance](https://nodejs.org/en/docs/guides/nodejs-performance-hoisting-best-practices/)
- [Docker for Node.js](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)

---

## 🎯 Roadmap d'apprentissage

1. **Week 1** : Atelier 6 de base ✅
2. **Week 2** : Ajouter niveau 1 improvements
3. **Week 3** : Base de données + vrais emails (Niveau 2)
4. **Week 4** : Scaling et DLQ (Niveau 3)
5. **Week 5+** : Déploiement et Kubernetes (Niveau 4)

---

Good luck ! 🚀

