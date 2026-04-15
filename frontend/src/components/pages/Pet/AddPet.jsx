import api from "../../../utils/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../form/Input";
import useFlashMessage from "../../../hooks/useFlashMessage";

const AddPet = () => {
  const [pet, setPet] = useState({ images: [] });
  const [preview, setPreview] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();

  function onFileChange(e) {
    const files = Array.from(e.target.files);
    setPreview(files);
    setPet({ ...pet, images: files });
  }

  function handleChange(e) {
    setPet({ ...pet, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    let msgType = "success";

    const formData = new FormData();

    Object.keys(pet).forEach((key) => {
      if (key === "images") {
        for (let i = 0; i < pet[key].length; i++) {
          formData.append("images", pet[key][i]);
        }
      } else {
        formData.append(key, pet[key]);
      }
    });

    const data = await api
      .post("/pets/create", formData, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => response.data)
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);
    if (msgType !== "error") navigate("/pet/mypets");
  }

  return (
    <section className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 font-['Quicksand']">
          Cadastrar um Pet
        </h1>
        <p className="text-gray-500">
          Depois ele ficará disponível para adoção
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="flex flex-wrap gap-4 justify-center mb-6">
          {preview.length > 0 ? (
            preview.map((image, index) => (
              <img
                key={index}
                src={URL.createObjectURL(image)}
                alt={pet.name}
                className="w-24 h-24 object-cover rounded-lg border-2 border-orange-500 shadow-sm"
              />
            ))
          ) : (
            <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs text-center border-2 border-dashed border-gray-300">
              Sem fotos
            </div>
          )}
        </div>

        <Input
          text="Imagens do Pet"
          type="file"
          name="images"
          handleOnChange={onFileChange}
          multiple={true}
        />
        <Input
          text="Nome do Pet"
          type="text"
          name="name"
          placeholder="Digite o nome"
          handleOnChange={handleChange}
        />
        <Input
          text="Idade do Pet"
          type="number"
          name="age"
          placeholder="Digite a idade"
          handleOnChange={handleChange}
        />
        <Input
          text="Peso do Pet (kg)"
          type="number"
          name="weight"
          placeholder="Digite o peso"
          handleOnChange={handleChange}
        />
        <Input
          text="Cor do Pet"
          type="text"
          name="color"
          placeholder="Digite a cor"
          handleOnChange={handleChange}
        />

        <button
          type="submit"
          className="mt-6 bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-all shadow-md active:scale-95"
        >
          Cadastrar Pet
        </button>
      </form>
    </section>
  );
};

export default AddPet;
