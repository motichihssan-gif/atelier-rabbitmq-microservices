#!/bin/bash

# start.sh - Script de démarrage rapide (Linux/Mac)
# Usage: bash start.sh

echo "🚀 Démarrage Atelier 6 RabbitMQ..."
echo ""

# Vérifier que Node.js est installé
if ! command -v node &> /dev/null
then
    echo "❌ Node.js n'est pas installé"
    exit 1
fi

echo "✅ Node.js détecté : $(node --version)"
echo ""

# Installer les dépendances si nécessaire
if [ ! -d "orders-api/node_modules" ]; then
    echo "📦 Installation des dépendances orders-api..."
    cd orders-api && npm install && cd ..
fi

if [ ! -d "email-worker/node_modules" ]; then
    echo "📦 Installation des dépendances email-worker..."
    cd email-worker && npm install && cd ..
fi

if [ ! -d "admin-ui/node_modules" ]; then
    echo "📦 Installation des dépendances admin-ui..."
    cd admin-ui && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installation des dépendances frontend..."
    cd frontend && npm install && cd ..
fi

echo ""
echo "✅ Dépendances OK"
echo ""

# Démarrer les services
echo "🎬 Démarrage des services..."
echo ""
echo "⏳ Opening terminals in 2 seconds..."
sleep 2

# Terminal 1: Orders API
open -a Terminal "cd '$PWD/orders-api' && npm start"

# Terminal 2: Email Worker
open -a Terminal "cd '$PWD/email-worker' && npm start"

# Terminal 3: Admin UI
open -a Terminal "cd '$PWD/admin-ui' && npm start"

# Terminal 4: Frontend
open -a Terminal "cd '$PWD/frontend' && npm start"

echo ""
echo "🚀 Tous les services ont été lancés !"
echo ""
echo "Services actifs :"
echo "  • Orders API    : http://localhost:3000"
echo "  • Admin UI      : http://localhost:4000"
echo "  • Frontend      : http://localhost:3001"
echo "  • Email Worker  : en attente..."
echo ""
