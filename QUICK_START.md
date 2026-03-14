# ⚡ Quick Start - 5 minutes

## 🎯 C'est quoi ?
Architecture de 4 services que communiquent via RabbitMQ :
- **Frontend** : Formulaire pour créer des commandes
- **Orders API** : Reçoit commande, publie message
- **RabbitMQ** : Stock messages (AlwaysData)
- **Email Worker** : Traite les emails asynchronement

---

## 🔑 Step 1 : Configuration (2 min)

Édite ces 3 fichiers avec **tes** credentials AlwaysData :

### orderapi.js
```javascript
const RABBIT_URL = "amqp://TONUSER:TONPASS@rabbitmq-TONHOST.alwaysdata.net:5672/TABASE";
```

### workeremail.js
```javascript
const RABBIT_URL = "amqp://TONUSER:TONPASS@rabbitmq-TONHOST.alwaysdata.net:5672/TABASE";
```

### adminui.js
```javascript
const USERNAME = "TONUSER";
const PASSWORD = "TONPASS";
const HOST = "rabbitmq-TONHOST.alwaysdata.net";
const VHOST = "TABASE";
```

**Où trouver tes infos?**
- Ça vient de ton account AlwaysData (RabbitMQ)
- Voir `SETUP.md` pour plus de détails

---

## 📦 Step 2 : Installation (2 min)

```bash
# Windows
start.bat

# Linux/Mac
bash start.sh

# Ou manuellement
make install
```

---

## 🚀 Step 3 : Lancer les services (1 min)

Ouvre **4 terminaux** différents :

**Terminal 1:**
```bash
cd orders-api && npm start
```

**Terminal 2:**
```bash
cd email-worker && npm start
```

**Terminal 3:**
```bash
cd admin-ui && npm start
```

**Terminal 4:**
```bash
cd frontend && npm start
```

---

## ✅ Step 4 : Test (1 min)

1. **Ouvre** http://localhost:3001
2. **Remplis le formulaire** :
   - Email : `test@example.com`
   - Montant : `120`
3. **Clique** "Créer la Commande"
4. **Observe** les terminaux :
   - ✅ Terminal 1 : Message publié
   - ✅ Terminal 2 : Email envoyé
   - ✅ Terminal 3 : Queue vide

---

## 📋 URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3001 |
| Admin UI | http://localhost:4000 |
| API (test) | http://localhost:3000/orders |

---

## 📚 Besoin d'aide?

| Problem | Lire |
|---------|------|
| Ça ne se connecte pas | SETUP.md |
| Erreur CORS | CORS_GUIDE.md |
| Test complète | TESTING.md |
| C'est quoi RabbitMQ | README.md |
| Améliorations | IMPROVEMENTS.md |
| Tous les fichiers | INDEX.md |

---

## 🎓 Concepts apprises

✅ Communication asynchrone  
✅ Message Broker (RabbitMQ)  
✅ Microservices architecture  
✅ Producteur/Consommateur  
✅ Résilience (worker down/up)  
✅ React + Node.js integration  

---

**Bon démarrage ! 🚀**

Questions? Voir INDEX.md pour la doc complète.
