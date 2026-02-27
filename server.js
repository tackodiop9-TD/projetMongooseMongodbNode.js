
const express = require("express");
const connectDB = require("./config/db");
const routes = require("./routes/route");
dotenv = require("dotenv").config();
const app = express();

// Middleware pour parser JSON
app.use(express.json());

// Connexion à MongoDB
connectDB();

// Utilisation des routes
app.use("/api", routes);

// Route racine
app.get("/", (req, res) => {
  res.send("User API MongoDB with Express");
});

// Démarrage du serveur
const PORT = process.env.PORT || 5030;
app.listen(PORT, () => {
  console.log(`Server lancé sur le port ${PORT}`);
});
