// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 5500;

// Servir tous les fichiers du dossier courant
app.use(express.static(__dirname));

// Page d'accueil par défaut → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Albion UI disponible sur : http://localhost:${PORT}`);
});
