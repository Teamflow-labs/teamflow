const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");

const healthRoutes = require("./routes/health.routes");
const openapiSpec = require("./docs/openapi");
const notFoundMiddleware = require("./middleware/not-found.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());

// Interactive API documentation
app.get("/api-docs.json", (req, res) => res.json(openapiSpec));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

// API routes
app.use("/api/health", healthRoutes);

// Handle unknown routes
app.use(notFoundMiddleware);

// Centralized error handling (must be last)
app.use(errorMiddleware);

module.exports = app;
