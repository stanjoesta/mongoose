// server.js

const mongoose = require('mongoose');
require('dotenv').config(); // Pour lire le fichier .env

// Connexion à MongoDB avec Mongoose
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connecté à MongoDB"))
.catch((err) => console.error("❌ Erreur de connexion :", err));
