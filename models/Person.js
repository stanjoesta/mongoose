// models/Person.js
const mongoose = require("mongoose");

// Schéma de la Personne
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String] // tableau de strings
});

// Création du modèle Person basé sur le schéma
const Person = mongoose.model("Person", personSchema);

module.exports = Person;
