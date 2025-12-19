const express = require("express");
const route = express.Router();
const userController = require("../controllers/userControllers");
const request = require("../controllers/requestControllers");
const auth = require("../middleware/authMiddleware");

// USER ROUTES
route.post("/register", userController.createUser);
route.post("/login", userController.login);

route.get("/users", userController.getUsers);
route.get("/users/:id", userController.getUserById);
route.put("/users/:id", userController.updateUsers);
route.delete("/users/:id", userController.deleteUser);

// Request ROUTES (Protected)
route.post("/requests", auth, request.createRequest);        // Create
route.get("/requests", auth, request.getRequests);           // Get all requests for logged-in user
route.get("/requests/:id", auth, request.getRequestById);    // Get one request (owned by user)
route.put("/requests/:id", auth, request.updateRequests);    // Update
route.delete("/requests/:id", auth, request.deleteRequest);  // Delete

module.exports = route;
