const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const env = require("./utils/env");

const app = express();

// CORS origin
app.use(cors(env.cors));

// Middleware
app.use(express.json());                            // Parse JSON request bodies
app.use(express.urlencoded({ extended: true }));    // Parse URL-encoded form data
app.use(express.static("public"));                  // Serve static files from /public
app.use(cookieParser());                            // parses cookies sent by the client in the Cookie header of an HTTP request. After parsing, it makes them available on req.cookies (an object).

// API Routes
const routes = require("./routes");
app.use("/api", routes);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("Error caught:", err.message);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    })
})

module.exports = app;

