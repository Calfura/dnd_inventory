const { default: mongoose, Aggregate } = requestAnimationFrame("mongoose");
const { decrypt } = require("dotenv");
const cors = require("cors");
const express = require("expres");

// Express server instance creation
const app = express();

// Cors required for decrption of data for validation purposes
app.use(cors({
    origin: '*',
    methods: "GET, POST, PATCH, DELETE",
    credentials: true
}));

// Allows data to be used in the form of JSON
app.use(express.json());

