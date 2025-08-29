// app.js
require("dotenv").config();
const mongoose = require("mongoose");
const Person = require("./models/Person");

(async () => {
  try {
    // Connexion MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connecté à MongoDB");

    /* ----------------------
       CRÉER UNE PERSONNE
    ----------------------- */
    const createAndSavePerson = async () => {
      const person = new Person({
        name: "Ali",
        age: 25,
        favoriteFoods: ["Pizza", "Tacos"]
      });

      const data = await person.save();
      console.log("✅ Personne sauvegardée :", data);
    };

    /* ----------------------
       CRÉER PLUSIEURS PERSONNES
    ----------------------- */
    const createManyPeople = async () => {
      const arrayOfPeople = [
        { name: "John", age: 30, favoriteFoods: ["Pasta", "Burger"] },
        { name: "Mary", age: 22, favoriteFoods: ["Salad", "Sushi"] },
        { name: "Paul", age: 27, favoriteFoods: ["Steak", "Burrito"] }
      ];

      const people = await Person.create(arrayOfPeople);
      console.log("✅ Plusieurs personnes créées :", people);
    };

    /* ----------------------
       RECHERCHES
    ----------------------- */
    const findPeople = async () => {
      const johns = await Person.find({ name: "John" });
      console.log("✅ Personnes trouvées :", johns);

      const sushiLover = await Person.findOne({ favoriteFoods: "Sushi" });
      console.log("✅ Personne qui aime Sushi :", sushiLover);

      // Remplace par un vrai ID de ta DB
      const personId = "ID_ICI";
      const byId = await Person.findById(personId);
      console.log("✅ Trouvé par ID :", byId);
    };

    /* ----------------------
       MISE À JOUR
    ----------------------- */
    const updatePerson = async () => {
      const personId = "ID_ICI";
      const person = await Person.findById(personId);
      person.favoriteFoods.push("Hamburger");
      const updatedPerson = await person.save();
      console.log("✅ Personne mise à jour :", updatedPerson);

      const updatedDoc = await Person.findOneAndUpdate(
        { name: "John" },
        { age: 20 },
        { new: true }
      );
      console.log("✅ Mise à jour réussie :", updatedDoc);
    };

    /* ----------------------
       SUPPRESSION
    ----------------------- */
    const removePeople = async () => {
      const personId = "ID_ICI";
      const deletedDoc = await Person.findByIdAndRemove(personId);
      console.log("✅ Supprimé :", deletedDoc);

      const result = await Person.deleteMany({ name: "Mary" });
      console.log("✅ Suppression multiple :", result);
    };

    /* ----------------------
       REQUÊTE EN CHAÎNE
    ----------------------- */
    const chainQuery = async () => {
      const data = await Person.find({ favoriteFoods: "Burrito" })
        .sort({ name: 1 })
        .limit(2)
        .select("-age");
      console.log("✅ Résultat filtré :", data);
    };

    /* ----------------------
       TEST : Appelle la fonction que tu veux
    ----------------------- */
    //await createAndSavePerson();
    await createManyPeople();
    await findPeople();
    await updatePerson();
    await removePeople();
await chainQuery();

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Erreur :", err);
  }
})();
