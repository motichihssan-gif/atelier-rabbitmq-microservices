# Configuration RabbitMQ - AlwaysData

## 📌 Comment obtenir tes credentials

1. **Connexion à AlwaysData**
   - Va sur https://admin.alwaysdata.com
   - Pose de ton compte

2. **Créer/Accéder à RabbitMQ**
   - Menu → RabbitMQ
   - Note ton `DATABASE_NAME` (ex: `fs2032026_rmq`)

3. **Créer un utilisateur RabbitMQ** (si pas déjà fait)
   - Onglet "Utilisateurs"
   - Crée un utilisateur ou utilise l'existant
   - Note le `USERNAME` et `PASSWORD`

4. **Obtenir le HOST**
   - Format : `rabbitmq-{YOUR_ACCOUNT}.alwaysdata.net`
   - Exemple : `rabbitmq-fs2032026.alwaysdata.net`

---

## ⚙️ Configuration des fichiers

### **orderapi.js**
```javascript
const RABBIT_URL = "amqp://TONUSER:TONPASS@rabbitmq-TONHOST.alwaysdata.net:5672/TABASE";
```

### **workeremail.js**
```javascript
const RABBIT_URL = "amqp://TONUSER:TONPASS@rabbitmq-TONHOST.alwaysdata.net:5672/TABASE";
```

### **adminui.js**
```javascript
const USERNAME = "TONUSER";
const PASSWORD = "TONPASS";
const HOST = "rabbitmq-TONHOST.alwaysdata.net";
const VHOST = "TABASE";
```

---

## 🔐 Caractères spéciaux dans le password

### ⚠️ Si ton password contient `@`

**Exemple :** `fs@2032026`

✅ **Encode le `@` en `%40`**

```javascript
// ❌ WRONG
const RABBIT_URL = "amqp://user:fs@2032026@host:5672/db";

// ✅ CORRECT
const RABBIT_URL = "amqp://user:fs%402032026@host:5672/db";
```

### Autres caractères à encoder
| Caractère | Code |
|-----------|------|
| @         | %40  |
| :         | %3A  |
| /         | %2F  |
| #         | %23  |
| ?         | %3F  |
| &         | %26  |

---

## 🧪 Test de connexion

### Via Node.js
```javascript
const amqp = require("amqplib");

async function testConnection() {
  try {
    const conn = await amqp.connect("amqp://user:pass@host:5672/db");
    console.log("✅ Connexion réussie !");
    await conn.close();
  } catch (e) {
    console.error("❌ Erreur:", e.message);
  }
}

testConnection();
```

---

## 📋 Checklist de configuration

- [ ] J'ai créé mon account AlwaysData
- [ ] J'ai créé une base RabbitMQ
- [ ] J'ai créé un utilisateur RabbitMQ
- [ ] J'ai noté mon HOST, USERNAME, PASSWORD, VHOST
- [ ] J'ai remplacé les variables dans les fichiers .js
- [ ] J'ai encodé les caractères spéciaux dans le password
- [ ] J'ai testé avec npm install et npm start

---

## 🆘 Support

Si tu as des problèmes de connexion :
1. Vérifie tes credentials avec le test Node.js
2. Vérifie l'encodage URL du password
3. Teste avec un password sans caractères spéciaux en premier
4. Contacte le support AlwaysData

---

**Bon démarrage ! 🚀**
