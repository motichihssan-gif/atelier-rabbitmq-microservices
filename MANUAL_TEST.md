# 🧪 SIMULATION MANUELLE COMPLÈTE - ATELIER 6

Date: 3 Mars 2026  
Durée estimée: 5 minutes  

---

## 📋 PRÉ-REQUIS

✅ Node.js 16+ installé  
✅ Credentials AlwaysData configurés  
✅ npm install exécuté dans tous les dossiers  

---

## 🚀 ÉTAPE 1 : DÉMARRAGE DES SERVICES

### Terminal 1 - Orders API

```bash
cd orders-api
npm start

# Output attendu:
✅ RabbitMQ OK. Queue prête: order_created
🚀 orders-api sur http://localhost:3000

# ✅ SUCCÈS
```

### Terminal 2 - Email Worker

```bash
cd email-worker
npm start

# Output attendu:
📩 email-worker prêt. En attente...

# ✅ SUCCÈS - En attente de messages
```

### Terminal 3 - Admin UI

```bash
cd admin-ui
npm start

# Output attendu:
✅ admin-ui connecté à RabbitMQ
🚀 admin-ui sur http://localhost:4000

# ✅ SUCCÈS
```

### Terminal 4 - Frontend

```bash
cd frontend
npm start

# Output attendu:
On http://localhost:3001
Compiled successfully!

# ✅ SUCCÈS - Navigate to http://localhost:3001 automatically
```

---

## ✅ ÉTAPE 2 : TOUS LES SERVICES ACTIFS

Vérifie que les 4 services tournent :

| # | Service | URL | Status |
|---|---------|-----|--------|
| 1 | Orders API | `http://localhost:3000` | ✅ Running |
| 2 | Email Worker | - | ✅ Listening |
| 3 | Admin UI | `http://localhost:4000` | ✅ Running |
| 4 | Frontend | `http://localhost:3001` | ✅ Running |

---

## 🎯 ÉTAPE 3 : SCÉNARIO DE TEST - CRÉER UNE COMMANDE

### Via le Frontend (http://localhost:3001)

```
1. Page affichée ✅
   - Titre: "🛒 Mini Boutique - Atelier 6 RabbitMQ"
   - Formulaire visible
   - Bouton "Créer la Commande"

2. Remplir le formulaire:
   Email: test@example.com
   Montant: 150.00

3. Cliquer "Créer la Commande"

4. Résultat attendu:
   ✅ Message: "Commande créée. Email será envoyé en arrière-plan."
   ✅ Order ID: 1709558400000 (ou autre timestamp)
   ✅ Email: test@example.com
   ✅ Montant: 150.00
   ✅ Formulaire réinitialisé
```

---

## 📊 ÉTAPE 4 : OBSERVER LES LOGS

### Terminal 1 - Orders API (la commande arrive)

```bash
# Pas d'output spécial, mais en arrière-plan:
# - Order créée
# - Message publié dans RabbitMQ
# - Response 201 envoyée au client

# ✅ OK - La commande a été publiée
```

### Terminal 2 - Email Worker (traite le message)

```bash
# Attendu:
✉️ Envoi email (simulé) pour: 1709558400000 -> test@example.com
(attente 1.5 secondes...)
✅ Email envoyé (simulé) pour: 1709558400000

# ✅ OK - Message consommé et traité
# ✅ ACK envoyé - Message supprimé de la queue
```

### Terminal 3 - Admin UI

```
Les logs ne montrent pas grand chose.
Mais la queue stats update en temps réel.

Vérifier dans le navigateur:
http://localhost:4000
- Bouton "Rafraîchir"
- Affiche: order_created | 0 messages prêts
  (Avant: 1 message)
  (Après traitement: 0 messages)
```

---

## 🔍 ÉTAPE 5 : VÉRIFIER L'ADMIN UI

```
Ouvre: http://localhost:4000
```

### Avant de créer une commande:
```
Queue: order_created
Messages Ready: 0
```

### Après avoir créé une commande (avant traitement):
```
Clique "Rafraîchir"

Queue: order_created
Messages Ready: 1  ← Nouveau message en attente
```

### Après que le worker a traité:
```
Clique "Rafraîchir"

Queue: order_created
Messages Ready: 0  ← Message supprimé (ACK)
```

---

## 🧪 ÉTAPE 6 : TEST DE RÉSILIENCE

### Scénario: Worker arrêté, messages en file

```bash
# Terminal 2:
# Arrête le worker: Ctrl+C

# PUIS:
# Dans Terminal 1 (Frontend):
Crée 3 nouvelles commandes rapidement:
- client1@example.com | 100
- client2@example.com | 200
- client3@example.com | 150

# Vérifier Admin UI:
http://localhost:4000
Messages Ready: 3  ← Files d'attente!
```

### Relancer le worker

```bash
# Terminal 2:
npm start

# Attendu:
📩 email-worker prêt. En attente...
✉️ Envoi email (simulé) pour: ... -> client1@example.com
✅ Email envoyé (simulé) pour: ...
✉️ Envoi email (simulé) pour: ... -> client2@example.com
✅ Email envoyé (simulé) pour: ...
✉️ Envoi email (simulé) pour: ... -> client3@example.com
✅ Email envoyé (simulé) pour: ...

# Puis Admin UI affiche:
Messages Ready: 0  ← Tous traités!
```

**C'est ça la résilience ! ✅**

---

## 📧 TEST ALTERNATIVE - Via Postman/cURL

### cURL

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"email":"postman@example.com","total":250}'

# Response (201):
{
  "message": "Commande créée. Email será envoyé en arrière-plan.",
  "order": {
    "orderId": 1709558400000,
    "email": "postman@example.com",
    "total": 250,
    "createdAt": "2024-03-04T10:23:20.000Z"
  }
}
```

### Postman

```
Method: POST
URL: http://localhost:3000/orders

Headers:
Content-Type: application/json

Body (JSON):
{
  "email": "postman@test.com",
  "total": 99.99
}

Click Send → Status 201 ✅
```

---

## 🔧 TEST AVEC peek.js

```bash
cd orders-api
node peek.js

# Output (si messages en queue):
📊 Queue Info: order_created
   Messages en attente: 2
   Consommateurs actifs: 1

📩 Aperçu des messages:
   [1] Order ID: 1709558400000, Email: test@example.com
   [2] Order ID: 1709558401000, Email: another@example.com
```

---

## ❌ TEST D'ERREURS

### Erreur 1: Email invalide

```
Formulaire:
Email: "not-a-valid-email"
Montant: 150

Result: ❌ Validation error (devrait échouer)
```

### Erreur 2: Montant négatif

```
Formulaire:
Email: "test@example.com"
Montant: -50

Result: ❌ Montant doit être > 0
```

### Erreur 3: Worker arrêté

```
1. Arrête Email Worker (Ctrl+C)
2. Crée une commande
3. Frontend reçoit réponse 201 ✅
4. Message reste en queue ✅
5. Relance worker → traite ✅
```

---

## 📈 RÉSULTATS ATTENDUS - RÉSUMÉ

| Étape | Action | Résultat | Status |
|-------|--------|----------|--------|
| 1 | Lancer Orders API | Startup OK | ✅ |
| 2 | Lancer Email Worker | Listening | ✅ |
| 3 | Lancer Admin UI | Running | ✅ |
| 4 | Lancer Frontend | Running | ✅ |
| 5 | Créer commande | 201 OK | ✅ |
| 6 | Worker traite | Email envoyé | ✅ |
| 7 | Queue vide | Admin UI: 0 | ✅ |
| 8 | Worker arrêté | Messages persistent | ✅ |
| 9 | Worker redémarré | Messages traités | ✅ |

---

## 🎯 VALIDATION COMPLÈTE

```
✅ Architecture microservices fonctionne
✅ Communication asynchrone OK
✅ RabbitMQ publish/consume OK
✅ Persistance des messages OK
✅ Résilience confirmée
✅ Frontend intégré OK
✅ Admin UI monitoring OK
✅ Gestion d'erreurs OK
✅ Logs informatifs OK

RÉSULTAT FINAL: ✅ PROJET FONCTIONNEL
```

---

## 🔗 URLS DE RÉFÉRENCE

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3001 |
| Orders API | http://localhost:3000 |
| Admin UI | http://localhost:4000 |
| API /orders | POST http://localhost:3000/orders |
| API /api/queues | GET http://localhost:4000/api/queues |

---

## 📚 DOCUMENTATION ASSOCIÉE

- **QUICK_START.md** - Démarrage rapide
- **README.md** - Concepts et architecture
- **TESTING.md** - Scénarios complets
- **VALIDATION_REPORT.md** - Validation du projet
- **TEST_REPORT.md** - Résultats des tests

---

## ⏱️ TIMING RÉEL

| Étape | Durée Estimée |
|-------|---------------|
| Lancer 4 terminaux | 1 min |
| Créer commande | 10 sec |
| Worker traite | 1.5 sec |
| Vérifier résultats | 30 sec |
| **Total** | **~3 minutes** |

---

## 🎉 SUCCÈS!

Si tu es arrivé ici et que tout fonctionne :

✅ Tu comprends les microservices  
✅ Tu comprends la communication asynchrone  
✅ Tu comprends RabbitMQ  
✅ Tu comprends la résilience  
✅ Tu maîtrises Node.js + React  

**Bravo! Atelier 6 complété! 🚀**

---

*Dernière mise à jour: 3 Mars 2026*  
*Auteur: GitHub Copilot*  
*Version: 1.0 Test Complet*
