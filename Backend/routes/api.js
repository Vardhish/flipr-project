import express from "express";
import Project from "../models/Project.js";
import Client from "../models/Client.js";
import Contact from "../models/Contact.js";
import Newsletter from "../models/Newsletter.js";

const router = express.Router();

// Add Project
router.post("/projects", async (req, res) => {
  const data = await Project.create(req.body);
  res.json(data);
});

// Get Projects
router.get("/projects", async (req, res) => {
  res.json(await Project.find());
});

// Add Client
router.post("/clients", async (req, res) => {
  res.json(await Client.create(req.body));
});

// Get Clients
router.get("/clients", async (req, res) => {
  res.json(await Client.find());
});

// Contact Form
router.post("/contact", async (req, res) => {
  await Contact.create(req.body);
  res.send("Saved");
});

router.get("/contact", async (req, res) => {
  res.json(await Contact.find());
});

// Newsletter
router.post("/newsletter", async (req, res) => {
  await Newsletter.create(req.body);
  res.send("Subscribed");
});

router.get("/newsletter", async (req, res) => {
  res.json(await Newsletter.find());
});

export default router;
