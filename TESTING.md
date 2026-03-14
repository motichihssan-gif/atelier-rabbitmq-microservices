# 🧪 Guide de Test Complet - Atelier 6

## 📋 Prérequis

Avant de tester, assure-toi que :
- ✅ Node.js 16+ est installé
- ✅ Dépendances installées (`npm install` dans chaque dossier)
- ✅ Credentials AlwaysData configurées dans les fichiers
- ✅ Connexion Internet active

---

## 🎬 Test Scénario 1 : Flux Normal

### **Étape 1 : Lancer les services (4 terminaux)**

**Terminal 1 - Orders API**
```bash
cd orders-api
npm start
```
✅ Output attendu :
```
✅ RabbitMQ OK. Queue prête: order_created
🚀 orders-api sur http://localhost:3000
```

**Terminal 2 - Email Worker**
```bash
cd email-worker
npm start
```
✅ Output attendu :
```
📩 email-worker prêt. En attente...
```

**Terminal 3 - Admin UI**
```bash
cd admin-ui
npm start
```
✅ Output attendu :
```
✅ admin-ui connecté à RabbitMQ
🚀 admin-ui sur http://localhost:4000
```

**Terminal 4 - Frontend**
```bash
cd frontend
npm start
```
✅ Output attendu :
```
Compiled successfully!
On http://localhost:3001
```

---

### **Étape 2 : Test via Frontend**

1. **Ouvre** http://localhost:3001
2. **Remplis le formulaire** :
   - Email : `test@example.com`
   - Montant : `150.00`
3. **Clique** "Créer la Commande"

**Result attendu :**
- ✅ Message de succès s'affiche
- ✅ commande JSON s'affiche
- ✅ Formulaire is réinitialisé

### **Étape 3 : Vérifier le traitement**

**Terminal Orders API :**
```
POST /orders traitée
✅ Message publié dans RabbitMQ
```

**Terminal Email Worker :**
```
✉️ Envoi email (simulé) pour: 1709558400000 -> test@example.com
(attente de 1.5 secondes...)
✅ Email envoyé (simulé) pour: 1709558400000
```

**Admin UI** (http://localhost:4000) :
- Clique "Rafraîchir"
- Queue vide = ✅ Message traité et supprimé

---

## 🎬 Test Scénario 2 : Résilience (Worker Down)

### **Simulation : Worker arrêté, puis redémarré**

1. **Lancer Orders API et Admin UI**
2. **Créer une commande** via Frontend
   - Email Worker **NE DOIT PAS** être lancé
3. **Observer l'Admin UI**
   - Clique "Rafraîchir"
   - Queue doit afficher **1 message en attente**
   - ✅ Message persiste même sans worker
4. **Lancer le Email Worker**
   ```bash
   cd email-worker
   npm start
   ```
5. **Observable immédiatement :**
   - Terminal Worker affiche "Envoi email..."
   - Message est traité
   - Queue redevient vide

**Avantages démontrés :**
- ✅ Commande enregistrée même si worker down
- ✅ Pas de perte de message
- ✅ Traitement automatique au redémarrage

---

## 🎬 Test Scénario 3 : Plusieurs Commandes

### **Créer 5 commandes rapidement**

1. **Arrête le Email Worker** (Ctrl+C)
2. **Crée 5 commandes via Frontend** :
   ```
   test1@ex.com - 100
   test2@ex.com - 200
   test3@ex.com - 150
   test4@ex.com - 75
   test5@ex.com - 300
   ```
3. **Admin UI** → Rafraîchir
   - Queue doit afficher **5 messages prêts**

4. **Relance le Worker** :
   ```bash
   npm start
   ```
5. **Observe** :
   ```
   ✉️ Envoi email (simulé) pour: 1234567890 -> test1@ex.com
   ✅ Email envoyé
   ✉️ Envoi email (simulé) pour: 1234567891 -> test2@ex.com
   ✅ Email envoyé
   ...
   ```
   - Traite **1 message à la fois** (prefetch: 1)
   - ~1.5 secondes par email

**Demonstration :**
- ✅ Queue gère les pic de charge
- ✅ Worker traite progressivement
- ✅ Aucun message perdu

---

## 🔍 Test via Postman/cURL

### **Alternative : Tester sans Frontend**

**cURL**
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"email":"curl@example.com","total":99.99}'
```

**Postman**
1. Créer nouvelle request
2. Method : **POST**
3. URL : `http://localhost:3000/orders`
4. Headers :
   ```
   Content-Type: application/json
   ```
5. Body (raw JSON) :
   ```json
   {
     "email": "postman@example.com",
     "total": 250.50
   }
   ```
6. Clique "Send"

**Response attendue :**
```json
{
  "message": "Commande créée. Email sera envoyé en arrière-plan.",
  "order": {
    "orderId": 1709558400000,
    "email": "postman@example.com",
    "total": 250.50,
    "createdAt": "2024-03-04T10:23:20.000Z"
  }
}
```

---

## 🔎 Test Utilitaire peek.js

### **Consulter la queue**

```bash
cd orders-api
node peek.js
```

**Output exemple** (si 2 messages en attente) :
```
📊 Queue Info: order_created
   Messages en attente: 2
   Consommateurs actifs: 1

📩 Aperçu des messages:
   [1] Order ID: 1709558400000, Email: client1@example.com
   [2] Order ID: 1709558401000, Email: client2@example.com
```

**Utilité :**
- ✅ Vérifier l'état de la queue sans Restful API
- ✅ Déboguer les messages
- ✅ Ne supprime pas les messages (safe)

---

## ❌ Tests d'Erreur

### **Test 1 : Credentials invalides**

Modifie la RABBIT_URL dans `orderapi.js` :
```javascript
const RABBIT_URL = "amqp://wronguser:wrongpass@host:5672/db";
```

Relance Orders API :
```bash
npm start
```

**Expected :**
```
❌ RabbitMQ init failed: 403 ACCESS-REFUSED
```

✅ **Restaure** les credentials corrects après test.

### **Test 2 : Queue inexistante**

Modifie le nom de la queue :
```javascript
const QUEUE = "non_existent_queue";
```

✅ **Restaure** après test : `order_created`

### **Test 3 : Pas de connexion Internet**

Coupe la connexion Internet et relance Orders API.

**Expected :**
```
❌ RabbitMQ init failed: getaddrinfo ENOTFOUND host
```

✅ **Rétablis** la connexion.

---

## 📊 Métriques à Vérifier

### **Admin UI - Queue Stats**

| Métrique | Valeur Attendue | Signification |
|----------|-----------------|---------------|
| Queue Name | `order_created` | Bonne queue |
| Messages Ready | `0` (après traitement) | Queue vide = OK |
| Consommateurs | `1` (si worker actif) | Worker connecté |

### **Logs à Vérifier**

| Service | Log Attendu | Problème ? |
|---------|-------------|-----------|
| Orders API | `✅ RabbitMQ OK` | ❌ Credentials |
| Email Worker | `📩 email-worker prêt` | ❌ Connexion |
| Admin UI | `✅ admin-ui connecté` | ❌ RABBIT_URL |
| Email Worker | `✅ Email envoyé` | ❌ Message malformé |

---

## ⏱️ Timing Attendu

- **Créer commande** (frontend to API) : < 100ms
- **Publier message** (API to RabbitMQ) : < 200ms
- **Traiter email** (worker) : ~1500ms (simulation)
- **Total côté client** : < 100ms ✅ (réponse immédiate)

---

## 🎯 Validation Complète du Projet

- [ ] Orders API démarre sans erreur
- [ ] Email Worker se connecte et attend
- [ ] Admin UI affiche les queues
- [ ] Frontend charge sans erreur CORS
- [ ] Créer une commande via Frontend réussit
- [ ] Email Worker traite le message
- [ ] Queue se vide après traitement
- [ ] Scénario résilience fonctionne (worker down/up)
- [ ] Plusieurs messages sont traités
- [ ] peek.js affiche la queue correctement
- [ ] Les logs sont clairs et informatifs

---

## 🐛 Debugging

### **Problème : CORS Error**

**Error :**
```
Access to XMLHttpRequest at 'http://localhost:3000/orders' from origin 
'http://localhost:3001' has been blocked by CORS policy
```

**Fix dans orders-api/orderapi.js :**
```javascript
const cors = require("cors");
app.use(cors());
```

Puis `npm install cors`.

### **Problème : Worker ne traite rien**

Checks :
- [ ] Worker est lancé (`npm start`)
- [ ] Queue s'appelle bien `order_created`
- [ ] RABBIT_URL est correct
- [ ] Messages en attente dans Admin UI

### **Problème : Commande non acceptée**

- [ ] Email valide ?
- [ ] Montant > 0 ?
- [ ] Orders API tourne ?
- [ ] Console pour les erreurs

---

## ✅ Conclusion du Test

Après completion de tous ces tests, tu auras validé :

1. ✅ Architecture microservices
2. ✅ Communication asynchrone
3. ✅ Persistance RabbitMQ
4. ✅ Résilience (worker down)
5. ✅ Scalabilité (plusieurs messages)
6. ✅ Error handling
7. ✅ Monitoring (Admin UI)
8. ✅ Frontend React intégré

**Bravo ! Atelier 6 complété ! 🎉**

---

## 📚 Sources

- [RabbitMQ Tutorials](https://www.rabbitmq.com/getstarted.html)
- [amqplib Documentation](https://github.com/amqp-node/amqplib)
- [AlwaysData RabbitMQ](https://www.alwaysdata.com/)

