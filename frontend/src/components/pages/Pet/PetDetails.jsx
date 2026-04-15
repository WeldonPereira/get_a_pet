import api from "../../../utils/api";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import useFlashMessage from "../../../hooks/useFlashMessage";

const PetDetails = () => {
  const [pet, setPet] = useState({});
  const { id } = useParams();
  const { setFlashMessage } = useFlashMessage();
  const [token] = useState(localStorage.getItem("token") || "");

  useEffect(() => {
    api.get(`/pets/${id}`).then((response) => {
      setPet(response.data.pet);
    });
  }, [id]);

  async function schedule() {
    let msgType = "success";

    const data = await api
      .patch(`/pets/schedule/${pet._id}`, null, {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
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
    <>
      {pet.name && (
        <section className="max-w-5xl mx-auto p-4 sm:p-8 mb-10">
          <div className="flex flex-col lg:flex-row gap-10 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            {/* Coluna das Imagens */}
            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 gap-4">
                {pet.images.map((image, index) => (
                  <img
                    key={index}
                    src={`${import.meta.env.VITE_API}/images/pets/${image}`}
                    alt={pet.name}
                    className="w-full h-100 object-cover rounded-2xl shadow-sm border border-gray-100"
                  />
                ))}
              </div>
            </div>

            {/* Coluna das Informações */}
            <div className="flex-1 flex flex-col justify-between py-4">
              <div>
                <div className="mb-6">
                  <h1 className="text-4xl font-extrabold text-gray-800 font-['Quicksand'] mb-2">
                    {pet.name}
                  </h1>
                  <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                    {pet.color}
                  </span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                      ⚖️
                    </div>
                    <p>
                      <span className="font-bold text-gray-800">Peso:</span>{" "}
                      {pet.weight}kg
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                      🎂
                    </div>
                    <p>
                      <span className="font-bold text-gray-800">Idade:</span>{" "}
                      {pet.age} anos
                    </p>
                  </div>
                </div>

                <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 mb-8">
                  <h3 className="font-bold text-orange-800 mb-2 italic">
                    Sobre a adoção:
                  </h3>
                  <p className="text-orange-700 text-sm leading-relaxed">
                    Ao clicar em solicitar visita, o tutor do pet receberá seus
                    dados de contato para agendar um encontro. Certifique-se de
                    que seu perfil está atualizado!
                  </p>
                </div>
              </div>

              {/* Ações */}
              {token ? (
                <button
                  onClick={schedule}
                  className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-200 active:scale-95 text-lg"
                >
                  Solicitar Visita
                </button>
              ) : (
                <div className="text-center p-4 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  <p className="text-gray-500 text-sm mb-3">
                    Você precisa estar logado para agendar uma visita.
                  </p>
                  <Link
                    to="/register"
                    className="text-orange-600 font-bold hover:underline"
                  >
                    Criar uma conta agora →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default PetDetails;
