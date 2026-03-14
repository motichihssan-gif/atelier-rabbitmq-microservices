# Makefile - Commandes rapides pour Atelier 6

.PHONY: help install start stop dev clean logs

help:
	@echo "=== Atelier 6 RabbitMQ - Commandes rapides ==="
	@echo ""
	@echo "make install      - Installer les dépendances de tous les services"
	@echo "make start-api    - Lancer Orders API (port 3000)"
	@echo "make start-worker - Lancer Email Worker"
	@echo "make start-admin  - Lancer Admin UI (port 4000)"
	@echo "make start-front  - Lancer Frontend React (port 3001)"
	@echo "make start-all    - Lancer TOUS les services (NEW TERMINALS)"
	@echo "make clean        - Nettoyer node_modules et build"
	@echo "make peek         - Consulter la queue (peek.js)"
	@echo ""

install:
	cd orders-api && npm install
	cd email-worker && npm install
	cd admin-ui && npm install
	cd frontend && npm install
	@echo "✅ Tous les modules installés"

start-api:
	cd orders-api && npm start

start-worker:
	cd email-worker && npm start

start-admin:
	cd admin-ui && npm start

start-front:
	cd frontend && npm start

start-all:
	@echo "⚠️  Ouvre 4 terminaux différents et lance :"
	@echo ""
	@echo "Terminal 1 : make start-api"
	@echo "Terminal 2 : make start-worker"
	@echo "Terminal 3 : make start-admin"
	@echo "Terminal 4 : make start-front"
	@echo ""
	@echo "Puis ouvre http://localhost:3001"

dev:
	@echo "Mode développement (nodemon) :"
	@echo ""
	@echo "Terminal 1 : cd orders-api && npm run dev"
	@echo "Terminal 2 : cd email-worker && npm run dev"
	@echo "Terminal 3 : cd admin-ui && npm run dev"
	@echo "Terminal 4 : cd frontend && npm start"

peek:
	cd orders-api && node peek.js

clean:
	rm -rf orders-api/node_modules
	rm -rf email-worker/node_modules
	rm -rf admin-ui/node_modules
	rm -rf frontend/node_modules
	@echo "✅ Dossiers node_modules supprimés"

logs-api:
	cd orders-api && npm start

logs-worker:
	cd email-worker && npm start

logs-admin:
	cd admin-ui && npm start
