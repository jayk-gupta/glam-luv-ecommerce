import jwt from "jsonwebtoken";
import { Request, Response ,NextFunction, RequestHandler} from "express";

// Fails with a clear message if the variable is missing.
function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return secret;
}

const jwtAuthMiddleware = (req:Request, res:Response, next:NextFunction) => {

  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({
      error: "Unauthorized: token not found",
    });
  }
  try {
    // verify jwt token
    const decodedValue = jwt.verify(token, getSecret());
    (req as any).userPayload = decodedValue;
    next();
  } catch (error: any) {
    console.error(error);
    res.status(500).json({
      error: "Invalid token",
      details: error.message,
    });
  }
};

// function to generate jwt token
const generateToken = (userData:any) => {
  return jwt.sign(userData, getSecret(), { expiresIn: "2d" });
};

export { jwtAuthMiddleware, generateToken };
