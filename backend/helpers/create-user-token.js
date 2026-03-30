import jwt from "jsonwebtoken";

const createUserToken = async (user, req, res) => {
  const token = jwt.sign(
    {
      name: user.name,
      id: user._id,
    },
    process.env.JWT_SECRET || "nossosecret",
    { expiresIn: "1d" },
  );

  return res.status(200).json({
    message: "Você está autenticado",
    token: token,
    userId: user._id,
  });
};

export default createUserToken;
