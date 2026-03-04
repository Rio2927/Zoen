const errorHandler = (err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  const details = err.details || undefined;

  if (process.env.NODE_ENV !== "production") {
    console.error("Error:", err);
  }

  res.status(status).json({
    error: {
      message,
      details,
    },
  });
};

module.exports = errorHandler;
