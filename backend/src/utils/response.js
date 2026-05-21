export const ok = (res, data, status = 200) => res.status(status).json(data);

export const fail = (res, error, status = 400) =>
  res.status(status).json({
    error: {
      message: error.message || "Request failed",
      code: error.code || "BAD_REQUEST"
    }
  });
