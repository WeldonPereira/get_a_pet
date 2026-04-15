import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../../utils/api";
import useFlashMessage from "../../../hooks/useFlashMessage";

const MyPets = () => {
  const [pets, setPets] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { setFlashMessage } = useFlashMessage();

  useEffect(() => {
    api
      .get("/pets/mypets", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setPets(response.data.pets);
      });
  }, [token]);

  async function removePet(id) {
    let msgType = "success";
    const data = await api
      .delete(`/pets/${id}`, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        const updatedPets = pets.filter((pet) => pet._id !== id);
        setPets(updatedPets);
        return response.data;
      })
      .catch((err) => {
        msgType = "error";
        return err.response.data;
      });

    setFlashMessage(data.message, msgType);
  }

  return (
    <section className="max-w-5xl mx-auto p-4 mb-10">
      {/* Header Responsivo */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center sm:text-left">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 font-['Quicksand']">
            Meus Pets
          </h1>
          <p className="text-gray-500 text-sm">
            Gerencie os pets disponíveis para adoção.
          </p>
        </div>
        <Link
          to="/pet/add"
          className="w-full sm:w-auto bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition-all shadow-md active:scale-95 text-center"
        >
          Cadastrar Pet
        </Link>
      </div>

      {/* Lista de Pets */}
      <div className="grid grid-cols-1 gap-4">
        {pets.length > 0 ? (
          pets.map((pet) => (
            <div
              key={pet._id}
              className="flex flex-col md:flex-row items-center justify-between bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow gap-4"
            >
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full md:w-auto text-center sm:text-left">
                <img
                  src={`${import.meta.env.VITE_API}/images/pets/${pet.images[0]}`}
                  alt={pet.name}
                  className="w-24 h-24 sm:w-20 sm:h-20 rounded-xl object-cover border border-gray-100 shadow-sm"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-700">
                    {pet.name}
                  </h3>
                  <div className="mt-1">
                    {pet.adopter ? (
                      <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full uppercase tracking-wider">
                        Adotado!
                      </span>
                    ) : (
                      <span className="text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded-full uppercase tracking-wider">
                        Em aberto
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Ações Responsivas */}
              <div className="flex flex-row gap-2 w-full md:w-auto justify-center">
                {pet.adopter ? (
                  <button
                    className="flex-1 md:flex-none text-gray-400 cursor-not-allowed font-medium px-6 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm"
                    disabled
                  >
                    Concluído
                  </button>
                ) : (
                  <>
                    <Link
                      to={`/pet/edit/${pet._id}`}
                      className="flex-1 md:flex-none text-center text-orange-600 font-bold px-4 py-2 border border-orange-100 rounded-lg hover:bg-orange-50 transition text-sm"
                    >
                      Editar
                    </Link>
                    <button
                      onClick={() => removePet(pet._id)}
                      className="flex-1 md:flex-none text-red-600 font-bold px-4 py-2 border border-red-100 rounded-lg hover:bg-red-50 transition text-sm"
                    >
                      Excluir
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">Nenhum pet cadastrado ainda.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyPets;
