import { RequestHandler } from "express";
import { User } from "../models/user.model";
import { generateToken } from "../utils/jwt";

export const login: RequestHandler = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({
    where: { email },
  });

  if (!user || user.get("password") !== password) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = generateToken(user.id);

  return res.json({
    message: "Login successful",
    token,
  });
};
