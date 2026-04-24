# 🦖 Slack Dinosauro

Bot Slack divertente che introduce un dinosauro virtuale nel tuo workspace!  
Il bot può rispondere a comandi, inviare messaggi automatici e aggiungere un tocco di umorismo alle conversazioni su Slack.

---

## 🚀 Caratteristiche

- 🦕 Interazioni con un dinosauro “virtuale”
- 💬 Risposte automatiche nei canali Slack
- ⚡ Integrazione con API Slack
- 🧠 Logica estendibile tramite Node.js / Express
- 🔧 Facile da configurare e personalizzare

---

## 📦 Tecnologie utilizzate

- Node.js
- Express
- Slack API (Bolt o Web API)
- dotenv per la gestione delle variabili d’ambiente

---

## 📁 Installazione

Clona il repository:

```bash
git clone https://github.com/msabetta/slack-dinosauro.git
cd slack-dinosauro
````

Installa le dipendenze:

```bash
npm install
```

---

## ⚙️ Configurazione

Crea un file `.env` nella root del progetto:

```env
SLACK_BOT_TOKEN=your-slack-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
PORT=3000
```

---

## ▶️ Avvio del progetto

Modalità sviluppo:

```bash
npm run dev
```

Avvio produzione:

```bash
npm start
```

---

## 🧪 Utilizzo

Una volta avviato il bot e installato nello workspace Slack:

* Mentiona il bot nei canali
* Invia comandi come `@dinosauro help`
* Interagisci con risposte casuali del dinosauro 🦖

---

## 📌 Roadmap

* [ ] Aggiungere comandi personalizzati
* [ ] Supporto emoji reactions
* [ ] Modalità “dinosauro arrabbiato”
* [ ] Integrazione con database

---

## 🤝 Contributi

Pull request e miglioramenti sono benvenuti!
Apri una issue per discutere modifiche importanti.

---

## 📄 Licenza

MIT License
