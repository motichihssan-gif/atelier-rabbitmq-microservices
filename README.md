# 🎓 Atelier 6 - RabbitMQ Communication Asynchrone (Microservices)

## 📋 Vue d'ensemble

Ce projet implémente une architecture de microservices avec communication asynchrone via **RabbitMQ** hébergé sur AlwaysData.

### Architecture

```
┌─────────────┐
│   Frontend  │ (React sur Vercel/localhost:3001)
│   (UI)      │
└──────┬──────┘
       │ HTTP POST /orders
       ▼
┌──────────────────┐
│  Orders API      │ (Node.js - port 3000)
│  (Producteur)    │
└──────┬───────────┘
       │ publish message
       ▼
┌──────────────────────────┐
│     RabbitMQ             │ (AlwaysData)
│  Queue: order_created    │
└──────┬───────────────────┘
       │ consume message
       ▼
┌──────────────────┐
│  Email Worker    │ (Node.js)
│  (Consommateur)  │
└──────────────────┘
```

---

## 🚀 Démarrage rapide

### 1️⃣ **Prerequisites**
- Node.js 16+ installé
- Compte AlwaysData avec RabbitMQ configuré
- npm ou yarn

### 2️⃣ **Structure du projet**

```
atelier6-rabbitmq/
├── orders-api/           # API REST (Producteur)
│   ├── package.json
│   ├── orderapi.js       # Serveur Express
│   └── peek.js           # Utilitaire pour consulter la queue
│
├── email-worker/         # Worker (Consommateur)
│   ├── package.json
│   └── workeremail.js    # Traite les messages
│
├── admin-ui/             # Interface de monitoring
│   ├── package.json
│   └── adminui.js        # Dashboard RabbitMQ
│
├── frontend/             # Interface utilisateur (React)
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
│
└── README.md
```

---

## 🔧 Installation et Configuration (installation)

### Configuration AlwaysData

Remplace ces valeurs avec tes vraies credentials AlwaysData :

```javascript
// Dans orderapi.js, workeremail.js, adminui.js
const RABBIT_URL = "amqp://TON_USERNAME:TON_PASSWORD@rabbitmq-TONHOST.alwaysdata.net:5672/TA_BASE";
```

**Exemple :**
```javascript
const RABBIT_URL = "amqp://fs2032026:mypassword@rabbitmq-fs2032026.alwaysdata.net:5672/bdd";
```

### Installation des dépendances

#### Orders API
```bash
cd orders-api
npm install
```

#### Email Worker
```bash
cd email-worker
npm install
```

#### Admin UI
```bash
cd admin-ui
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

---

## 🎮 Lancement des Services

### **Terminal 1 : Orders API** (Port 3000)
```bash
cd orders-api
npm start
# ou
npm run dev    # avec nodemon (hot reload)
```

**Output attendu:**
```
✅ RabbitMQ OK. Queue prête: order_created
🚀 orders-api sur http://localhost:3000
```

### **Terminal 2 : Email Worker**
```bash
cd email-worker
npm start
# ou
npm run dev
```

**Output attendu:**
```
📩 email-worker prêt. En attente...
```

### **Terminal 3 : Admin UI** (Port 4000)
```bash
cd admin-ui
npm start
# ou
npm run dev
```

**Output attendu:**
```
🚀 admin-ui sur http://localhost:4000
```

Puis ouvre http://localhost:4000 pour voir le dashboard.

### **Terminal 4 : Frontend** (Port 3001)
```bash
cd frontend
npm start
```

Le navigateur s'ouvrira automatiquement sur http://localhost:3001

---

## ✅ Scénario de Test

### **Étape 1 : Lancer les services**
- Orders API (port 3000) ✅
- Email Worker ✅
- Admin UI (port 4000) ✅
- Frontend (port 3001) ✅

### **Étape 2 : Créer une commande via le Frontend**
1. Va sur http://localhost:3001
2. Remplis le formulaire :
   - Email : `client@example.com`
   - Montant : `120.50`
3. Clique sur "Créer la Commande"

### **Étape 3 : Observer le traitement**

**Dans le terminal Orders API :**
```
POST /orders - Commande créée
```

**Dans le terminal Email Worker :**
```
✉️ Envoi email (simulé) pour: 1234567890
(attente de 1.5 secondes)
✅ Email envoyé (simulé) pour: 1234567890
```

**Dans Admin UI (http://localhost:4000) :**
- Clique sur "Rafraîchir"
- Vérifie que la queue est vide (message traité)

---

## 🧪 Tester la Résilience

### **Scénario : Worker arrêté, puis redémarré**

1. **Crée une commande** via le frontend
2. **Arrête le Email Worker** (Ctrl+C dans le terminal 2)
3. **Observe** : le message reste dans la queue (admin UI)
4. **Relance le Worker** :
   ```bash
   npm start
   ```
5. **Le Worker traite automatiquement** les messages en attente

**Avantages :**
- ✅ Commande enregistrée immédiatement
- ✅ Message persiste en cas de panne
- ✅ Aucun email perdu
- ✅ Traitement asynchrone = réponse rapide

---

## 🔍 Utilitaires

### **peek.js** - Consulter la queue sans la modifier

```bash
cd orders-api
node peek.js
```

**Output :**
```
📊 Queue Info: order_created
   Messages en attente: 2
   Consommateurs actifs: 1

📩 Aperçu des messages:
   [1] Order ID: 1234567890, Email: client@example.com
   [2] Order ID: 1234567891, Email: another@example.com
```

---

## 🎯 Concepts Clés

### **Communication Synchrone (HTTP)**
```
Client → Orders API → Email Service
         (attend la réponse)
```
- ❌ Lent si Email Service est lent
- ❌ Email perdu si service down

### **Communication Asynchrone (RabbitMQ)**
```
Client → Orders API → RabbitMQ → Email Worker
(Réponse immédiate)
```
- ✅ Réponse rapide au client
- ✅ Message persiste
- ✅ Scalabilité (plusieurs workers)
- ✅ Résilience

### **Durable & Persistent**
```javascript
// Garantir la persistance
await channel.assertQueue(QUEUE, { durable: true });
channel.sendToQueue(QUEUE, payload, { persistent: true });
```

### **ACK (Acknowledgement)**
```javascript
// Confirmer le traitement
channel.ack(msg);    // Message supprimé
channel.nack(msg, false, true);  // Message remis en queue
```

---

## 📚 Documentation RabbitMQ

### **Producteur (Orders API)**
```javascript
// Envoyer un message
channel.sendToQueue("queue_name", Buffer.from(JSON.stringify(data)), {
  persistent: true  // Message sauvegardé
});
```

### **Consommateur (Email Worker)**
```javascript
// Traiter un message
channel.consume("queue_name", async (msg) => {
  const data = JSON.parse(msg.content.toString());
  // Traiter...
  channel.ack(msg);  // Supprimer le message
});
```

---

## 🚨 Troubleshooting

### **Erreur : Connection refused**
```
❌ RabbitMQ init failed: connect ECONNREFUSED
```
- Vérifie tes credentials AlwaysData
- Vérifie que la queue est créée sur AlwaysData
- Vérifie la connexion Internet

### **Erreur : Invalid credentials**
```
❌ RabbitMQ init failed: 403 ACCESS-REFUSED
```
- Double-check le USERNAME et PASSWORD
- Si @ dans le password, encode en %40

### **Messages non traités**
- Vérifie que Email Worker est lancé
- Utilise `peek.js` pour vérifier la queue
- Utilise Admin UI pour voir l'état

### **Port déjà utilisé**
```
listen EADDRINUSE: address already in use :::3000
```
```bash
# Trouver et tuer le processus
lsof -i :3000
kill -9 <PID>
```

---

## 🎓 Ce que tu vas apprendre

1. **Architecture des Microservices**
   - Découplage entre services
   - Communication asynchrone

2. **Message Broker (RabbitMQ)**
   - Producteur/Consommateur
   - Queue et persistance
   - ACK et NACK

3. **Node.js & Express**
   - Serveurs HTTP
   - Clients AMQP

4. **React Frontend**
   - Formulaires
   - Appels HTTP (fetch)
   - Gestion d'état

5. **Résilience & Scalabilité**
   - Gestion des pannes
   - Passage à l'échelle

---

## 📖 Lecture Recommandée

- [RabbitMQ Documentation](https://www.rabbitmq.com/documentation.html)
- [AMQP Concepts](https://www.rabbitmq.com/tutorials/amqp-concepts.html)
- [Node.js amqplib](https://github.com/amqp-node/amqplib)
- [Microservices Pattern](https://microservices.io/)

---

## 📝 Notes

- Le frontend React nécessite une policy CORS sur l'API (à ajouter si en production)
- Normalement, tu déploierais sur Vercel, Heroku ou Render
- Pour la production, utilise un vrai service email (SendGrid, Mailgun, etc.)

---

**Bon atelier ! 🚀**
