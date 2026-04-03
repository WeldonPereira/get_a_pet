import getToken from "../helpers/get-token.js";
import Pet from "../models/Pet.js";
import getUserByToken from "../helpers/get-user-by-token.js";
import { isValidObjectId } from "mongoose";

class PetController {
  static async create(req, res) {
    const { name, age, weight, color } = req.body;
    const images = req.files;
    const available = true;

    const requiredFields = { name, age, weight, color };
    for (const [key, value] of Object.entries(requiredFields)) {
      if (!value) {
        return res
          .status(422)
          .json({ message: `O campo ${key} é obrigatório!` });
      }
    }

    if (images.length === 0) {
      return res.status(422).json({ message: "A imagem é obrigatória!" });
    }

    const token = getToken(req);
    const user = await getUserByToken(token);

    const pet = new Pet({
      name,
      age,
      weight,
      color,
      available,
      images: [],
      user: {
        _id: user._id,
        name: user.name,
        image: user.image,
        phone: user.phone,
      },
    });

    images.map((image) => {
      pet.images.push(image.filename);
    });

    try {
      const newPet = await pet.save();
      res.status(201).json({
        message: "Pet cadastrado com sucesso!",
        newPet,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async getAll(req, res) {
    try {
      const pets = await Pet.find().sort("-createdAt");

      res.status(200).json({
        pets: pets,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Erro ao buscar os pets, tente mais tarde." });
    }
  }

  static async getAllUserPets(req, res) {
    try {
      const token = getToken(req);
      const user = await getUserByToken(token);

      const pets = await Pet.find({ "user._id": user._id }).sort("-createdAt");

      res.status(200).json({
        pets,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar os pets do usuário." });
    }
  }

  static async getAllUserAdoptions(req, res) {
    try {
      const token = getToken(req);
      const user = await getUserByToken(token);

      const pets = await Pet.find({ "adopter._id": user._id }).sort(
        "-createdAt",
      );

      res.status(200).json({
        pets,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Erro ao buscar as adoções do usuário." });
    }
  }

  static async getPetById(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    try {
      const pet = await Pet.findById(id);

      if (!pet) {
        return res.status(404).json({ message: "Pet não encontrado!" });
      }

      res.status(200).json({
        pet: pet,
      });
    } catch (error) {
      res.status(500).json({ message: "Erro ao buscar o pet." });
    }
  }

  static async removePetById(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    try {
      const pet = await Pet.findById(id);

      if (!pet) {
        return res.status(404).json({ message: "Pet não encontrado!" });
      }

      const token = getToken(req);
      const user = await getUserByToken(token);

      if (pet.user._id.toString() !== user._id.toString()) {
        return res.status(422).json({
          message:
            "Houve um problema em processar a sua solicitação, tente novamente mais tarde!",
        });
      }

      await Pet.findByIdAndDelete(id);

      res.status(200).json({ message: "Pet removido com sucesso!" });
    } catch (error) {
      res.status(500).json({ message: "Erro ao remover o pet." });
    }
  }

  static async updatePet(req, res) {
    const { id } = req.params;
    const { name, age, weight, color, available } = req.body;
    const images = req.files;

    const updateData = {};

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    const pet = await Pet.findById(id);

    if (!pet) {
      return res.status(404).json({ message: "Pet não encontrado!" });
    }

    const token = getToken(req);
    const user = await getUserByToken(token);

    if (pet.user._id.toString() !== user._id.toString()) {
      return res.status(422).json({
        message:
          "Houve um problema em processar a sua solicitação, tente novamente mais tarde!",
      });
    }

    if (!name) {
      return res.status(422).json({ message: "O nome é obrigatório!" });
    } else {
      updateData.name = name;
    }

    if (!age) {
      return res.status(422).json({ message: "A idade é obrigatória!" });
    } else {
      updateData.age = age;
    }

    if (!weight) {
      return res.status(422).json({ message: "O peso é obrigatório!" });
    } else {
      updateData.weight = weight;
    }

    if (!color) {
      return res.status(422).json({ message: "A cor é obrigatória!" });
    } else {
      updateData.color = color;
    }

    if (available === undefined) {
      return res
        .status(422)
        .json({ message: "O status de disponibilidade é obrigatório!" });
    } else {
      updateData.available = available;
    }

    if (images && images.length > 0) {
      updateData.images = [];
      images.map((image) => {
        updateData.images.push(image.filename);
      });
    }

    try {
      await Pet.findByIdAndUpdate(id, updateData);

      res.status(200).json({ message: "Pet atualizado com sucesso!" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async schedule(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    try {
      const pet = await Pet.findById(id);

      if (!pet) {
        return res.status(404).json({ message: "Pet não encontrado!" });
      }

      const token = getToken(req);
      const user = await getUserByToken(token);

      if (pet.user._id.equals(user._id)) {
        return res.status(422).json({
          message: "Você não pode agendar uma visita com seu próprio pet!",
        });
      }

      if (pet.adopter) {
        if (pet.adopter._id.equals(user._id)) {
          return res.status(422).json({
            message: "Você já agendou uma visita para este pet!",
          });
        }
      }

      pet.adopter = {
        _id: user._id,
        name: user.name,
        image: user.image,
      };

      await Pet.findByIdAndUpdate(id, pet);

      res.status(200).json({
        message: `A visita foi agendada com sucesso, entre em contato com ${pet.user.name} pelo telefone ${pet.user.phone}`,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async concludeAdoption(req, res) {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(422).json({ message: "ID inválido!" });
    }

    try {
      const pet = await Pet.findById(id);

      if (!pet) {
        return res.status(404).json({ message: "Pet não encontrado!" });
      }

      const token = getToken(req);
      const user = await getUserByToken(token);

      if (!pet.user._id.equals(user._id)) {
        return res.status(422).json({
          message:
            "Houve um problema em processar a sua solicitação, tente novamente mais tarde!",
        });
      }

      if (!pet.adopter) {
        return res.status(422).json({
          message:
            "Este pet ainda não possui um interessado para concluir a adoção!",
        });
      }

      pet.available = false;

      await Pet.findByIdAndUpdate(id, pet);

      res.status(200).json({
        message: "Parabéns! O ciclo de adoção foi finalizado com sucesso.",
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

export default PetController;
