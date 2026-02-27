const User = require("../models/usermodels");

// Créer un utilisateur
exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();
    
    return res.status(201).json(savedUser);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// Créer plusieurs utilisateurs
exports.createManyUsers = async (req, res) => {
  try {
    const users = await User.insertMany(req.body);
    return res.status(201).json(users);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// Rechercher par nom
exports.getUsersByName = async (req, res) => {
  try {
    const users = await User.find({ name: req.params.name });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// Rechercher par plat préféré
exports.getUserByFood = async (req, res) => {
  try {
    const user = await User.findOne({ favoriteFoods: req.params.food });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

//ajoute un plat préféré à un utilisateur: hamburger
exports.addHamburger = async (req, res) => {
  try { 
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.favoriteFoods.push("hamburger");
    const updatedUser = await user.save();
    return res.status(200).json(updatedUser);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

//moodifier un utilisateur en lui ajoutant un plat 
exports.updatefavoriteFoods = async (req, res) => {
  try { 
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.favoriteFoods.push(req.body.food);
    const updatedUser = await user.save();
    return res.status(200).json(updatedUser);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};


// Rechercher par ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// Mettre à jour les plats préférés
exports.updateUserFoods = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    user.favoriteFoods.push(req.body.food);
    const updatedUser = await user.save();
    return res.status(200).json(updatedUser);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};


// Mettre à jour l'âge
exports.updateUserAge = async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { name: req.params.name },
      { age: req.body.age },
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ message: "User not found" });
    return res.status(200).json(updatedUser);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// Supprimer par ID
exports.deleteUserById = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

// Supprimer plusieurs par nom
exports.deleteUsersByName = async (req, res) => {
  try { 
    const result = await User.deleteMany({ name: req.params.name });
    return res.status(200).json({ message: `${result.deletedCount} users deleted successfully` });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};