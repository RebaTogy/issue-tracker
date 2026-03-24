import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, UserAttributes } from "../models/user.model";

export interface AuthRequest extends Request {
  user?: UserAttributes;
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token missing or invalid" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return res.status(500).json({ message: "JWT secret missing" });
  }

  try {
    const decoded = jwt.verify(token, secret) as { id: number };

    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user.toJSON() as UserAttributes;

    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
