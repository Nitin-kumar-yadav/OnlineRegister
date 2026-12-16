import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// TODO: cookieOptions
export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  maxAge: 15 * 24 * 60 * 60 * 1000,
};

// TODO: generateToken
export const generateToken = (id, res) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "15d" });
  res.cookie("token", token, cookieOptions);
  return token;
};
