import User from "../models/User.js";
import bcrypt from "bcrypt";
import createUserToken from "../helpers/create-user-token.js";
import getToken from "../helpers/get-token.js";
import jwt from "jsonwebtoken";

class UserController {
  static async register(req, res) {
    const { name, email, phone, password, confirmpassword } = req.body;

    const requiredFields = { name, email, phone, password, confirmpassword };

    for (const [key, value] of Object.entries(requiredFields)) {
      if (!value) {
        return res
          .status(422)
          .json({ message: `O campo ${key} é obrigatório!` });
      }
    }

    if (password !== confirmpassword) {
      return res.status(422).json({
        message: "A senha e a confirmação de senha precisam ser iguais!",
      });
    }

    try {
      const userExists = await User.findOne({ email });
      if (userExists) {
        return res.status(422).json({ message: "E-mail já cadastrado!" });
      }

      const salt = await bcrypt.genSalt(12);
      const passwordHash = await bcrypt.hash(password, salt);

      const user = new User({
        name,
        email,
        phone,
        password: passwordHash,
      });

      const newUser = await user.save();

      await createUserToken(newUser, req, res);
    } catch (error) {
      res.status(500).json({ message: "Erro ao processar sua solicitação!" });
    }
  }

  static async login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(422)
        .json({ message: "E-mail e senha são obrigatórios!" });
    }

    try {
      const user = await User.findOne({ email });

      if (!user) {
        return res.status(422).json({ message: "E-mail ou senha inválidos!" });
      }

      const checkPassword = await bcrypt.compare(password, user.password);

      if (!checkPassword) {
        return res.status(422).json({ message: "E-mail ou senha inválidos!" });
      }

      await createUserToken(user, req, res);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Erro interno no servidor." });
    }
  }

  static async checkUser(req, res) {
    let currentUser = null;

    if (req.headers.authorization) {
      const token = getToken(req);

      try {
        const decoded = jwt.verify(token, "nossosecret");

        currentUser = await User.findById(decoded.id).select("-password");
      } catch (error) {
        console.warn("Token inválido detectado");
        currentUser = null;
      }
    }

    return res.status(200).send(currentUser);
  }

  static async getUserById(req, res) {
    const { id } = req.params;

    try {
      const user = await User.findById(id).select("-password").lean();

      if (!user) {
        return res.status(404).json({
          message: "Usuário não encontrado!",
        });
      }

      return res.status(200).json({ user });
    } catch (error) {
      console.error(`[GetUserById Error]: ${error.message}`);
      return res.status(400).json({ message: "ID de usuário inválido!" });
    }
  }

  static async editUser(req, res) {
    const { id } = req.params;
    const { name, email, phone, password, confirmpassword } = req.body;

    try {
      const user = await User.findById(id);

      if (!user) {
        return res.status(404).json({ message: "Usuário não encontrado!" });
      }

      if (req.file) {
        user.image = req.file.filename;
      }

      if (!name || !email || !phone) {
        return res
          .status(422)
          .json({ message: "Nome, e-mail e telefone são obrigatórios!" });
      }

      const userExists = await User.findOne({ email: email });

      if (user.email !== email && userExists) {
        return res
          .status(422)
          .json({ message: "Por favor, utilize outro e-mail!" });
      }

      user.name = name;
      user.email = email;
      user.phone = phone;

      if (password !== confirmpassword) {
        return res.status(422).json({ message: "As senhas não conferem!" });
      } else if (password === confirmpassword && password != null) {
        const salt = await bcrypt.genSalt(12);
        const passwordHash = await bcrypt.hash(password, salt);

        user.password = passwordHash;
      }

      await user.save();

      res.status(200).json({ message: "Usuário atualizado com sucesso!" });
    } catch (error) {
      res.status(500).json({ message: "Erro interno no servidor" });
    }
  }
}

export default UserController;
