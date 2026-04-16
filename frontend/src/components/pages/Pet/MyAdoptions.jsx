import api from "../../../utils/api";
import { useState, useEffect } from "react";
import useFlashMessage from "../../../hooks/useFlashMessage";

const MyAdoptions = () => {
  const [pets, setPets] = useState([]);
  const [token] = useState(localStorage.getItem("token") || "");
  const { setFlashMessage } = useFlashMessage();

  useEffect(() => {
    api
      .get("/pets/myadoptions", {
        headers: {
          Authorization: `Bearer ${JSON.parse(token)}`,
        },
      })
      .then((response) => {
        setPets(response.data.pets);
      });
  }, [token]);

  return (
    <section className="max-w-5xl mx-auto p-4 mb-10">
      <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 font-['Quicksand']">
          Minhas Adoções
        </h1>
        <p className="text-gray-500 text-sm">
          Acompanhe os pets que você solicitou visita para adotar.
        </p>
      </div>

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
                  <div className="mt-1 flex flex-col gap-1">
                    <p className="text-gray-500 text-sm">
                      <span className="font-bold">Falar com:</span>{" "}
                      {pet.user.name}
                    </p>
                    <p className="text-gray-500 text-sm">
                      <span className="font-bold">Ligue para:</span>{" "}
                      {pet.user.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-row gap-2 w-full md:w-auto justify-center">
                {pet.adopter ? (
                  <span className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
                    ✅ Adoção Concluída
                  </span>
                ) : (
                  <span className="bg-orange-50 text-orange-600 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
                    ⏳ Visita Solicitada
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">
              Você ainda não solicitou nenhuma adoção.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyAdoptions;
