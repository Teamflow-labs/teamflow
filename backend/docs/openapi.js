const openapiSpec = {
  openapi: "3.0.3",
  info: {
    title: "TeamFlow API",
    version: "1.0.0",
    description:
      "Interactive documentation for the TeamFlow API. Only endpoints currently implemented by the backend are listed.",
  },
  servers: [{ url: "/", description: "Current server" }],
  tags: [{ name: "Health", description: "Service health checks" }],
  paths: {
    "/api/health": {
      get: {
        tags: ["Health"],
        summary: "Check API and database status",
        description:
          "Returns the API process status and the current MongoDB connection state.",
        operationId: "getHealth",
        responses: {
          "200": {
            description: "Health status returned.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/HealthResponse" },
                example: {
                  status: "success",
                  message: "Teamflow API is running.",
                  data: {
                    application: "running",
                    uptime: 123.45,
                    database: "connected",
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      HealthResponse: {
        type: "object",
        required: ["status", "message", "data"],
        properties: {
          status: { type: "string", example: "success" },
          message: { type: "string", example: "Teamflow API is running." },
          data: {
            type: "object",
            required: ["application", "uptime", "database"],
            properties: {
              application: { type: "string", example: "running" },
              uptime: {
                type: "number",
                format: "float",
                description: "Process uptime in seconds.",
                example: 123.45,
              },
              database: {
                type: "string",
                enum: [
                  "disconnected",
                  "connected",
                  "connecting",
                  "disconnecting",
                  "unknown",
                ],
              },
            },
          },
        },
      },
    },
  },
};

module.exports = openapiSpec;
