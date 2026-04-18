import api from "../../../utils/api";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Input from "../../form/Input";
import useFlashMessage from "../../../hooks/useFlashMessage";

const EditPet = () => {
  const [pet, setPet] = useState({ images: [] });
  const [preview, setPreview] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { id } = useParams();
  const { setFlashMessage } = useFlashMessage();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get(`/pets/${id}`, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setPet(response.data.pet);
      });
  }, [token, id]);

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
      .patch(`/pets/${id}`, formData, {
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
    <section className="max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 mt-6 sm:mt-10 mb-10">
      <div className="mb-8 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 font-['Quicksand']">
          Editando: {pet.name}
        </h1>
        <p className="text-gray-500 text-sm">
          Atualize as informações do pet para adoção
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="flex flex-wrap gap-3 justify-center mb-6">
          {preview.length > 0
            ? preview.map((image, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(image)}
                  alt={pet.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border-2 border-orange-500 shadow-sm"
                />
              ))
            : pet.images &&
              pet.images.map((image, index) => (
                <img
                  key={index}
                  src={`${import.meta.env.VITE_API}/images/pets/${image}`}
                  alt={pet.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-gray-200"
                />
              ))}
        </div>

        <Input
          text="Trocar Imagens"
          type="file"
          name="images"
          handleOnChange={onFileChange}
          multiple={true}
        />
        <Input
          text="Nome"
          type="text"
          name="name"
          placeholder="Digite o nome"
          handleOnChange={handleChange}
          value={pet.name || ""}
        />
        <Input
          text="Idade"
          type="number"
          name="age"
          placeholder="Digite a idade"
          handleOnChange={handleChange}
          value={pet.age || ""}
        />
        <Input
          text="Peso (kg)"
          type="number"
          name="weight"
          placeholder="Digite o peso"
          handleOnChange={handleChange}
          value={pet.weight || ""}
        />
        <Input
          text="Cor"
          type="text"
          name="color"
          placeholder="Digite a cor"
          handleOnChange={handleChange}
          value={pet.color || ""}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <button
            type="submit"
            className="bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-all shadow-md active:scale-95"
          >
            Salvar Alterações
          </button>
          <button
            type="button"
            onClick={() => navigate("/pet/mypets")}
            className="bg-gray-100 text-gray-600 font-bold py-3 rounded-lg hover:bg-gray-200 transition-all"
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
};

export default EditPet;
