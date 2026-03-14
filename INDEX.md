# 📑 Index Complet - Atelier 6 RabbitMQ

## 📂 Structure du Projet

```
atelier6-rabbitmq/
│
├── 📖 **DOCUMENTATION**
│   ├── README.md                 ← LIRE EN PREMIER
│   ├── SETUP.md                  ← Configuration AlwaysData
│   ├── TESTING.md                ← Guide complet de test
│   ├── CORS_GUIDE.md             ← Résoudre les erreurs CORS
│   ├── IMPROVEMENTS.md           ← Améliorations futures
│   ├── INDEX.md                  ← Ce fichier
│   └── .env.example              ← Exemple de configuration
│
├── 🎯 **SCRIPTS DE DÉMARRAGE**
│   ├── start.sh                  ← Démarrage Linux/Mac
│   ├── start.bat                 ← Démarrage Windows
│   └── Makefile                  ← Commandes rapides
│
├── ⚙️ **CONFIGURATION**
│   ├── config.js                 ← Config centralisée
│   └── .gitignore                ← Fichiers à ignorer
│
├── 📡 **orders-api/** (Producteur)
│   ├── orderapi.js               ← Serveur Express
│   ├── peek.js                   ← Utilitaire inspection queue
│   └── package.json              ← Dépendances
│
├── 📬 **email-worker/** (Consommateur)
│   ├── workeremail.js            ← Worker RabbitMQ
│   └── package.json              ← Dépendances
│
├── 🎛️ **admin-ui/** (Dashboard)
│   ├── adminui.js                ← Interface monitoring
│   └── package.json              ← Dépendances
│
└── 💻 **frontend/** (Interface Utilisateur)
    ├── package.json              ← Config React
    ├── public/
    │   └── index.html            ← HTML racine
    └── src/
        ├── App.js                ← Composant principal
        ├── App.css               ← Styles
        ├── index.js              ← Point d'entrée
        └── index.css             ← Styles globaux
```

---

## 🚀 Démarrage Rapide

### Première fois
```bash
# 1. Installer les dépendances
make install                    # ou: bash start.sh / start.bat

# 2. Configurer les credentials (voir SETUP.md)
# Éditer: orderapi.js, workeremail.js, adminui.js
```

### Démarrage normal
```bash
# Option 1: Makefile (Linux/Mac)
make start-all

# Option 2: Scripts (Windows)
start.bat

# Option 3: Manuellement (tous les OS)
# Terminal 1: cd orders-api && npm start
# Terminal 2: cd email-worker && npm start
# Terminal 3: cd admin-ui && npm start
# Terminal 4: cd frontend && npm start
```

### Puis
```
Ouvre : http://localhost:3001
```

---

## 📚 Guides par Sujet

### **Architecture & Concepts**
| Document | Sujet |
|----------|-------|
| README.md | Vue d'ensemble complète |
| README.md#concepts | Communication sync vs async |
| IMPROVEMENTS.md | Patterns avancés |

### **Setup & Configuration**
| Document | Sujet |
|----------|-------|
| SETUP.md | Configuration AlwaysData |
| SETUP.md | Caractères spéciaux |
| CORS_GUIDE.md | Erreurs CORS (Frontend) |
| .env.example | Variables d'environnement |
| config.js | Configuration centralisée |

### **Exécution & Tests**
| Document | Sujet |
|----------|-------|
| README.md#test | Test de base |
| TESTING.md | Test complet (5 scénarios) |
| TESTING.md#postman | Test via Postman/cURL |
| README.md#peek | Utilitaire peek.js |

### **Troubleshooting**
| Document | Sujet |
|----------|-------|
| README.md#troubles | Erreurs Common |
| CORS_GUIDE.md | Problèmes CORS |
| TESTING.md#debug | Debugging détaillé |

### **Amélioration**
| Document | Sujet |
|----------|-------|
| IMPROVEMENTS.md | Roadmap d'apprentissage |
| IMPROVEMENTS.md#quick | Quick wins |

---

## 🎮 Services & URLs

| Service | URL | Port | Rôle |
|---------|-----|------|------|
| Frontend | http://localhost:3001 | 3001 | Interface utilisateur |
| Orders API | http://localhost:3000 | 3000 | Endpoint POST /orders |
| Admin UI | http://localhost:4000 | 4000 | Dashboard RabbitMQ |
| Email Worker | - | - | Consommateur queue |
| RabbitMQ | rabbitmq-{host}.alwaysdata.net | 5672 | Broker messages |

---

## 🔑 Commandes Essentielles

### Installation
```bash
make install                         # Installer tous les modules
npm install                          # Dans un dossier spécifique
```

### Démarrage
```bash
make start-api                       # Orders API seul
make start-worker                    # Email Worker seul
make start-admin                     # Admin UI seul
make start-front                     # Frontend seul
make start-all                       # Tous (4 terminaux)
```

### Développement
```bash
npm run dev                          # Avec nodemon (hot reload)
node peek.js                         # Consulter queue
make clean                           # Nettoyer node_modules
```

---

## ✅ Checklist de Configuration

### AlwaysData Setup
- [ ] Compte AlwaysData créé
- [ ] Base RabbitMQ créée (exemple: `fs2032026_rmq`)
- [ ] Utilisateur RabbitMQ créé
- [ ] HOST noté (ex: `rabbitmq-fs2032026.alwaysdata.net`)
- [ ] USERNAME & PASSWORD notés

### Projet Setup
- [ ] orderapi.js configué (RABBIT_URL)
- [ ] workeremail.js configué (RABBIT_URL)
- [ ] adminui.js configué (username, password, host, vhost)
- [ ] `npm install` exécuté dans chaque dossier

### Test
- [ ] Orders API démarre ✅
- [ ] Email Worker démarre ✅
- [ ] Admin UI démarre ✅
- [ ] Frontend charge ✅
- [ ] Commande créée via UI ✅
- [ ] Email Worker traite ✅
- [ ] Queue vide (après traitement) ✅

---

## 🐛 Erreurs Courantes

| Erreur | Fichier | Solution |
|--------|---------|----------|
| Connection refused | orderapi.js | Vérifier RABBIT_URL |
| 403 ACCESS-REFUSED | workeremail.js | Vérifier credentials |
| CORS error | Frontend | Installer cors  (voir CORS_GUIDE.md) |
| Module not found | - | Exécuter `npm install` |
| Port already in use | - | Tuer le processus existant |

---

## 📖 Lectures Recommandées

**Dans l'ordre :**
1. README.md (vue d'ensemble)
2. SETUP.md (configuration)
3. TESTING.md (mise en pratique)
4. CORS_GUIDE.md (si erreur)
5. IMPROVEMENTS.md (next steps)

---

## 🎯 Objectifs d'apprentissage

Après cet atelier, tu comprends :

- ✅ Architecture microservices
- ✅ Communication asynchrone (RabbitMQ)
- ✅ Producteur/Consommateur pattern
- ✅ Message persistence & durability
- ✅ ACK/NACK & gestion d'erreurs
- ✅ Résilience (worker down/up)
- ✅ Frontend React intégré
- ✅ Node.js + Express basics
- ✅ Monitoring avec Admin UI

---

## 🚨 Support & Aide

### Avant de demander de l'aide
1. Consulte le README.md
2. Rédige le bon guide (SETUP/TESTING/CORS)
3. Utilise `node peek.js` pour debugger
4. Vérifiez les logs des terminaux

### Question typiques
- **"Ça ne se connecte pas"** → SETUP.md
- **"Ça ne marche pas"** → TESTING.md
- **"Erreur CORS"** → CORS_GUIDE.md
- **"Quoi faire après?"** → IMPROVEMENTS.md

---

## 📊 Arborescence des Fichiers

```
atelier6-rabbitmq/
├── start.bat
├── start.sh
├── Makefile
├── README.md          ← Lire en premier
├── SETUP.md
├── TESTING.md
├── CORS_GUIDE.md
├── IMPROVEMENTS.md
├── INDEX.md           ← Tu es ici
├── .gitignore
├── .env.example
├── config.js
│
├── orders-api/
│   ├── package.json
│   ├── orderapi.js
│   └── peek.js
│
├── email-worker/
│   ├── package.json
│   └── workeremail.js
│
├── admin-ui/
│   ├── package.json
│   └── adminui.js
│
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── App.css
        ├── index.js
        └── index.css
```

---

**Dernière mise à jour:** March 3, 2026  
**Version:** 1.0 - Atelier 6 Complet  
**Auteur:** GitHub Copilot

**Happy coding! 🚀**
