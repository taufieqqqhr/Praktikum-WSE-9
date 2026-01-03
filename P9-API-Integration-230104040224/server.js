require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");

const countriesRoutes = require("./src/routes/countries.routes");
const weatherRoutes = require("./src/routes/weather.routes");
const notFoundMiddleware = require("./src/middleware/notfound.middleware");
const errorMiddleware = require("./src/middleware/error.middleware");
const openApiDoc = require("./src/docs/openapi.js");

const app = express();
const PORT = 3001;

// Middleware global
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/countries", countriesRoutes);
app.use("/api/weather", weatherRoutes);

// Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDoc));

// Not Found & Error Handler
app.use(notFoundMiddleware);
app.use(errorMiddleware);

// Run server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
