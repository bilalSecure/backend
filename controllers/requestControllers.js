// Request Controllers
const Request = require("../models/request");

// CREATE Request (Linked to logged-in user)
exports.createRequest = async (req, res) => {
  try {

    const { title, description, phonenumber, location } = req.body;

    if (!title || !description || !phonenumber || !location) {
      return res.status(400).send("All fields are required");
    }

    const newRequest = new Request({
      title,
      description,
      phonenumber,
      location,
      user: req.user.id, // attach user
    });

    await newRequest.save();

    res.status(201).json({
      message: "Request added successfully!",
      request: newRequest,
    });
  } catch (error) {
    res.status(500).send("Error adding request: " + error.message);
  }
};

// GET ALL  RequestS FOR LOGGED-IN USER ONLY
exports.getRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user.id }); // filtering by user
    res.json(requests);
  } catch (error) {
    res.status(500).send("Error fetching requests: " + error.message);
  }
};

// GET ONE Request (must belong to logged-in user)
exports.getRequestById = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await Request.findOne({ _id: id, user: req.user.id });

    if (!request) return res.status(404).send("request not found!");

    res.json(request);
  } catch (error) {
    res.status(500).send("Error fetching request: " + error.message);
  }
};

// UPDATE Request (must belong to logged-in user)
exports.updateRequests = async (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    const request = await Request.findOne({ _id: id, user: req.user.id });

    if (!request) return res.status(404).send("Request not found!");

    Object.assign(request, updatedData);
    await request.save();

    res.status(200).json({
      message: `Request with ID ${id} updated.`,
      request,
    });
  } catch (error) {
    res.status(500).send("Error updating request: " + error.message);
  }
};

// DELETE Request (must belong to logged-in user)
exports.deleteRequest = async (req, res) => {
  const { id } = req.params;

  try {
    const request = await Request.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!request) return res.status(404).send("Request not found!");

    res.status(200).json({
      message: `Request with ID ${id} deleted.`,
      request,
    });
  } catch (error) {
    res.status(500).send("Error deleting request: " + error.message);
  }
};
