import { useState, useEffect } from "react";
import api from "../../../utils/api";
import useFlashMessage from "../../../hooks/useFlashMessage";
import Input from "../../form/Input";

const Profile = () => {
  const [user, setUser] = useState({});
  const [preview, setPreview] = useState("");
  const { setFlashMessage } = useFlashMessage();
  const token = localStorage.getItem("token") || "";

  useEffect(() => {
    api
      .get("/users/checkuser", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setUser(response.data);
      });
  }, [token]);

  function onFileChange(e) {
    setPreview(e.target.files[0]);
    setUser({ ...user, [e.target.name]: e.target.files[0] });
  }

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    let msgType = "success";

    const formData = new FormData();

    Object.keys(user).forEach((key) => formData.append(key, user[key]));

    const data = await api
      .patch(`/users/edit/${user._id}`, formData, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        return response.data;
      })
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);
  }

  return (
    <section className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-10">
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 font-['Quicksand']">
          Configurações do Perfil
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Mantenha seus dados atualizados para facilitar as adoções.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="flex justify-center mb-6">
          {(user.image || preview) && (
            <img
              className="w-32 h-32 rounded-full object-cover border-4 border-orange-500 shadow-md"
              src={
                preview
                  ? URL.createObjectURL(preview)
                  : `${import.meta.env.VITE_API}/images/users/${user.image}`
              }
              alt={user.name}
            />
          )}
        </div>

        <Input
          text="Imagem"
          type="file"
          name="image"
          handleOnChange={onFileChange}
        />
        <Input
          text="E-mail"
          type="email"
          name="email"
          placeholder="Digite o e-mail"
          handleOnChange={handleChange}
          value={user.email || ""}
        />
        <Input
          text="Nome"
          type="text"
          name="name"
          placeholder="Digite o nome"
          handleOnChange={handleChange}
          value={user.name || ""}
        />
        <Input
          text="Telefone"
          type="text"
          name="phone"
          placeholder="Digite o seu telefone"
          handleOnChange={handleChange}
          value={user.phone || ""}
        />
        <Input
          text="Senha"
          type="password"
          name="password"
          placeholder="Digite a sua nova senha"
          handleOnChange={handleChange}
        />
        <Input
          text="Confirmação de senha"
          type="password"
          name="confirmpassword"
          placeholder="Confirme a sua nova senha"
          handleOnChange={handleChange}
        />

        <button
          type="submit"
          className="mt-6 bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-all shadow-md active:scale-95"
        >
          Atualizar Perfil
        </button>
      </form>
    </section>
  );
};

export default Profile;
