# 🎵 Music Shop - Progetto Separato Frontend/Backend

Questo progetto è la versione separata dell'e-commerce di strumenti musicali, originariamente sviluppato con Next.js e ora diviso in:
- **Backend**: Node.js + Express (API REST)
- **Frontend**: React standalone (Create React App)

## 📁 Struttura del Progetto

```
music-shop-separated/
├── README.md                    # Questo file
├── music-shop-backend/          # Backend Node.js/Express
│   ├── server.js               # Server principale
│   ├── routes/                 # Route API
│   │   ├── products.js         # API prodotti
│   │   └── posts.js           # API post blog
│   ├── package.json           # Dipendenze backend
│   └── .env                   # Configurazione (PORT=4000)
└── music-shop-frontend/         # Frontend React
    ├── src/
    │   ├── components/         # Componenti React
    │   │   ├── Header.jsx      # Header con navigazione
    │   │   ├── Footer.jsx      # Footer
    │   │   └── CartModal.jsx   # Modal carrello
    │   ├── pages/              # Pagine principali
    │   │   ├── HomePage.jsx    # Homepage con prodotti
    │   │   └── PostsPage.jsx   # Pagina blog
    │   ├── context/            # Context React
    │   │   └── CartContext.js  # Gestione stato carrello
    │   ├── App.js              # App principale
    │   └── index.js            # Entry point
    ├── public/                 # File statici
    └── package.json            # Dipendenze frontend (con proxy)
```

## 🚀 Come Avviare il Sito

### Prerequisiti
- Node.js (versione 16 o superiore)
- npm

### 1. Avvio Backend (Porta 4000)

```bash
# Entra nella cartella backend
cd music-shop-separated/music-shop-backend

# Installa le dipendenze (solo la prima volta)
npm install

# Avvia il server in modalità sviluppo
npm run dev
```

Il backend sarà disponibile su: **http://localhost:4000**

**Endpoints disponibili:**
- `GET /api/health` - Health check del server
- `GET /api/products` - Lista prodotti
- `GET /api/products/:id` - Prodotto specifico
- `GET /api/posts` - Lista post del blog
- `GET /api/posts/:id` - Post specifico

### 2. Avvio Frontend (Porta 3000)

**Apri un nuovo terminale** e esegui:

```bash
# Entra nella cartella frontend
cd music-shop-separated/music-shop-frontend

# Installa le dipendenze (solo la prima volta)
npm install

# Avvia l'app React
npm start
```

Il frontend sarà disponibile su: **http://localhost:3000**

### 3. Navigazione

Apri il browser e vai su **http://localhost:3000** per utilizzare il sito.

## ⚙️ Funzionalità Implementate

### Frontend React
- ✅ **Homepage**: Lista prodotti con immagini e prezzi
- ✅ **Carrello**: Aggiungi/rimuovi prodotti, modifica quantità
- ✅ **Selezione multipla**: Seleziona più prodotti e aggiungili al carrello
- ✅ **Blog**: Sezione articoli con post informativi
- ✅ **Navigazione**: Header con menu e contatore carrello
- ✅ **Responsive**: Design adattivo per mobile e desktop

### Backend Express
- ✅ **API REST**: Endpoints per prodotti e post
- ✅ **CORS**: Configurato per accettare richieste dal frontend
- ✅ **Dati Mock**: Prodotti e post di esempio
- ✅ **Filtri**: Query parameters per categoria e disponibilità
- ✅ **Error Handling**: Gestione errori e risposte standardizzate

## 🔧 Configurazione

### Porte
- **Backend**: 4000 (configurabile in `music-shop-backend/.env`)
- **Frontend**: 3000 (default Create React App)

### Proxy
Il frontend ha un proxy configurato in `package.json` che inoltra le chiamate `/api/*` al backend su porta 4000. Questo permette di usare URL relativi nel codice frontend:

```javascript
// Nel frontend puoi scrivere:
fetch('/api/products')
// Invece di:
fetch('http://localhost:4000/api/products')
```

## 🛠️ Comandi Utili

### Backend
```bash
cd music-shop-separated/music-shop-backend

# Modalità sviluppo (con nodemon)
npm run dev

# Modalità produzione
npm start

# Installare dipendenze
npm install
```

### Frontend
```bash
cd music-shop-separated/music-shop-frontend

# Avvio sviluppo
npm start

# Build produzione
npm run build

# Test
npm test

# Installare dipendenze
npm install

# Cambiare porta (se 3000 è occupata)
PORT=3001 npm start
```

## 🔄 Fermare i Server

Per fermare i server in esecuzione:
1. Nel terminale dove gira il server, premi **Ctrl+C** (o **Cmd+C** su Mac)
2. Conferma con **Y** se richiesto

## 📝 Note Tecniche

### Differenze dal Progetto Next.js Originale
- **Routing**: Da Next.js App Router a React Router DOM
- **API**: Da Next.js API Routes a Express routes
- **Build**: Da Next.js build a Create React App
- **Styling**: CSS mantenuto identico
- **State Management**: Context API mantenuto

### Dipendenze Principali

**Backend:**
- `express` - Framework web
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Variabili d'ambiente
- `nodemon` - Auto-restart in sviluppo

**Frontend:**
- `react` - Libreria UI
- `react-router-dom` - Routing
- `react-scripts` - Build tools

## 🐛 Troubleshooting

### Problema: Porta già in uso
```bash
# Se la porta 4000 è occupata, cambia in .env:
PORT=4001

# Se la porta 3000 è occupata:
PORT=3001 npm start
```

### Problema: CORS Error
Verifica che il backend sia avviato e che il proxy in `frontend/package.json` punti alla porta corretta.

### Problema: Moduli non trovati
```bash
# Reinstalla le dipendenze
rm -rf node_modules package-lock.json
npm install
```

## 🎯 Prossimi Sviluppi

Possibili miglioramenti futuri:
- [ ] Database reale (MongoDB/PostgreSQL)
- [ ] Autenticazione utenti
- [ ] Sistema di pagamento
- [ ] Admin panel
- [ ] Deploy su cloud (Vercel, Netlify, Heroku)
- [ ] Docker containerization
- [ ] Testing automatizzato

---

**Creato da:** Separazione da progetto Next.js originale  
**Data:** 26 Settembre 2024  
**Versione:** 1.0.0
