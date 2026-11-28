export function errorMiddleware(err, req, res, next) {
  if (err?.name === "ValidationError") {
    return res.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: err.message,
      },
    });
  }

  if (err?.name === "CastError") {
    return res.status(400).json({
      error: {
        code: "INVALID_ID",
        message: "El parámetro ingresado no es válido",
      },
    });
  }

  const status = err?.status || 500;
  const code = err?.code || "INTERNAL_SERVER_ERROR";
  const message =
    status === 500 ? "Error interno del servidor" : err.message || "Error en la solicitud";

  return res.status(status).json({
    error: {
      code,
      message,
    },
  });
}