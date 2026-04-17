import jwt from "jsonwebtoken";
import User from "../models/User.js";

const getUserByToken = async (token) => {
  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, "nossosecret");
    const userId = decoded.id;

    const user = await User.findOne({ _id: userId });

    return user;
  } catch (error) {
    return null;
  }
};

export default getUserByToken;
