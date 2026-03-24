import jwt, { SignOptions } from "jsonwebtoken";

export const generateToken = (id: string) => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN;

  if (!secret) {
    throw new Error("JWT_SECRET is missing");
  }

  const options: SignOptions = {
    expiresIn: expiresIn as SignOptions["expiresIn"], // ✅ FIX
  };

  return jwt.sign({ id }, secret, options);
};
