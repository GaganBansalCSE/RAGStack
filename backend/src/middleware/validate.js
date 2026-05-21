export const validate = (schema) => (req, _res, next) => {
  const parsed = schema.safeParse({ body: req.body, params: req.params, query: req.query });
  if (!parsed.success) {
    const err = new Error(parsed.error.issues.map((issue) => issue.message).join(", "));
    err.status = 400;
    err.code = "VALIDATION_ERROR";
    return next(err);
  }
  req.validated = parsed.data;
  return next();
};
