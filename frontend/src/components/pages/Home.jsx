import api from "../../utils/api";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Home = () => {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    api.get("/pets").then((response) => {
      setPets(response.data.pets);
    });
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 font-['Quicksand'] mb-4">
          Adote um <span className="text-orange-500">Amigo</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Veja os detalhes de cada pet e conheça quem pode ser seu novo
          companheiro para a vida toda.
        </p>
      </div>

      {/* Grid de Pets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {pets.length > 0 ? (
          pets.map((pet) => (
            <div
              key={pet._id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Imagem do Pet */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={`${import.meta.env.VITE_API}/images/pets/${pet.images[0]}`}
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 shadow-sm">
                  {pet.color}
                </div>
              </div>

              {/* Informações */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 font-['Quicksand']">
                  {pet.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">
                  <span className="font-bold text-gray-700">Peso:</span>{" "}
                  {pet.weight}kg
                </p>

                {pet.adopter ? (
                  <button
                    disabled
                    className="w-full bg-gray-100 text-gray-400 font-bold py-3 rounded-xl cursor-not-allowed"
                  >
                    Adotado
                  </button>
                ) : (
                  <Link
                    to={`/pet/${pet._id}`}
                    className="block w-full text-center bg-orange-500 text-white font-bold py-3 rounded-xl hover:bg-orange-600 transition-colors shadow-md active:scale-95"
                  >
                    Ver Detalhes
                  </Link>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-20">
            <p className="text-gray-400 text-xl italic">
              Não há pets cadastrados ou disponíveis para adoção no momento.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Home;
