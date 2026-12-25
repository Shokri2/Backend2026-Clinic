export const notFound = (req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.path} not found` });
};

// Express 5 forwards errors from async handlers here, so controllers
// don't need their own try/catch just to return a 500.
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error.name === "CastError") {
    return res.status(400).json({ message: `Invalid ${error.path}` });
  }

  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "This record already exists" });
  }

  const status = error.status || 500;

  if (status >= 500) {
    console.error(`${req.method} ${req.path}`, error);
  }

  return res.status(status).json({
    message: status < 500 ? error.message : "Internal server error",
  });
};
