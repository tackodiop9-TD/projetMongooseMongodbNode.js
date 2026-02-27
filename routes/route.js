const express = require("express");
const router = express.Router();

const usercontroller = require("../controllers/usercontroller");

// Routes POST
router.post("/addUser", usercontroller.createUser);
router.post("/users", usercontroller.createManyUsers);

// Routes GET
router.get("/user/name/:name", usercontroller.getUsersByName);
router.get("/user/food/:food", usercontroller.getUserByFood);
router.get("/user/:id", usercontroller.getUserById);

// Routes PUT
router.put("/user/:name", usercontroller.updateUserAge);
router.put("/user/foods/:id", usercontroller.updateUserFoods);
router.put("/user/update/:id", usercontroller.updateUserById);
router.put("/update-food/:id", usercontroller.updatefavoriteFoods);

// Routes DELETE
router.delete("/user/:id", usercontroller.deleteUserById);
router.delete("/users/name/:name", usercontroller.deleteUsersByName);


module.exports = router;