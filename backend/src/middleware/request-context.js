import { newId } from "../utils/ids.js";

export const requestContext = (req, _res, next) => {
  req.requestId = req.headers["x-request-id"] || newId("req");
  next();
};
