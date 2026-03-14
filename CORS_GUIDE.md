# CORS Configuration - Frontend ↔ Backend

## ⚠️ Problème : Erreur CORS

Si le Frontend (localhost:3001) ne peut pas appeler l'Orders API (localhost:3000), tu vas voir cette erreur :

```
Access to XMLHttpRequest at 'http://localhost:3000/orders' from origin 
'http://localhost:3001' has been blocked by CORS policy
```

## ✅ Solution : Installer et configurer CORS

### **Étape 1 : Installer le module CORS**

```bash
cd orders-api
npm install cors
```

### **Étape 2 : Configurer dans orderapi.js**

Ajoute ceci en haut du fichier, après les imports :

```javascript
const cors = require("cors");
const express = require("express");
const amqp = require("amqplib");

const app = express();

// 🔑 AJOUTER CETTE LIGNE
app.use(cors());

app.use(express.json());
```

### **Étape 3 : Redémarrer l'API**

```bash
npm start
```

## 🔐 CORS Sécurisé (Production)

En production, ne pas activer CORS pour TOUS les domaines. À la place :

```javascript
app.use(cors({
  origin: [
    "http://localhost:3001",      // Développement local
    "https://tondomaine.com",     // Production
  ],
  credentials: true,
}));
```

## 📋 Alternatives

### **Option 1 : Proxy via React**

Dans `frontend/package.json`, ajoute :

```json
{
  "proxy": "http://localhost:3000"
}
```

Puis dans `src/App.js`, utilise :

```javascript
// Au lieu de http://localhost:3000/orders
const res = await fetch("/orders", {
  method: "POST",
  ...
});
```

### **Option 2 : Utiliser le même port (Nginx/Reverse Proxy)**

En production : 
- Frontend sur `/` (port 80)
- API sur `/api/` (port 80, via proxy)

---

## 🆘 Troubleshooting CORS

| Erreur | Cause | Solution |
|--------|-------|----------|
| `No 'Access-Control-Allow-Origin'` | CORS pas configuré | Installer et ajouter `cors()` |
| `credentials mode is 'include'` | Cookie/Auth manquante | Ajouter `credentials: true` |
| `OPTIONS request fails` | Preflight fail | Vérifier les headers CORS |

---

## ✅ Test après CORS

1. Relance l'API : `npm start`
2. Recharge le Frontend : F5
3. Crée une commande
4. ✅ Doit fonctionner sans erreur CORS

