import { ErrorRequestHandler, NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import multer from "multer";

// An error we raise on purpose, with the status code the client should get.
export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// Express 4 does not catch errors thrown inside async functions.
// This wrapper catches them and passes them to errorHandler below.
export const asyncHandler =
  (fn: (req: any, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };

// Every error ends up here. It picks the status code and sends a safe message.
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  let status = 500;
  let message = "Something went wrong";

  if (err instanceof HttpError) {
    status = err.status;
    message = err.message;
  } else if (
    err instanceof mongoose.Error.ValidationError ||
    err instanceof mongoose.Error.CastError
  ) {
    status = 400;
    message = "Some fields are missing or invalid";
  } else if (err instanceof multer.MulterError) {
    const tooLarge = err.code === "LIMIT_FILE_SIZE";
    status = tooLarge ? 413 : 400;
    message = tooLarge ? "Image must be 4 MB or smaller" : "Invalid upload";
  } else if (err.status >= 400 && err.status < 500) {
    // e.g. the request body was not valid JSON
    status = err.status;
    message = "Invalid request";
  }

  // Full details go to the server logs only, never to the user.
  if (status >= 500) console.error(`${req.method} ${req.path} failed:`, err);

  res.status(status).json({ message });
};
