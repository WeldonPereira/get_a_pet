import { useContext, useState } from "react";
import { Link } from "react-router-dom";

import Input from "../../form/Input";

import { Context } from "../../../context/UserContext";

const Register = () => {
  const [user, setUser] = useState({});
  const { register } = useContext(Context);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    register(user);
  }

  return (
    <section className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <h1 className="text-3xl font-bold text-center mb-2 font-['Quicksand'] text-gray-800">
        Registrar
      </h1>
      <p className="text-gray-500 text-center mb-8 text-sm">
        Crie sua conta para começar a ajudar os pets!
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col">
        <Input
          text="Nome"
          type="text"
          name="name"
          placeholder="Digite o seu nome"
          handleOnChange={handleChange}
        />
        <Input
          text="Telefone"
          type="text"
          name="phone"
          placeholder="Digite o seu telefone"
          handleOnChange={handleChange}
        />
        <Input
          text="E-mail"
          type="email"
          name="email"
          placeholder="Digite o seu e-mail"
          handleOnChange={handleChange}
        />
        <Input
          text="Senha"
          type="password"
          name="password"
          placeholder="Digite a sua senha"
          handleOnChange={handleChange}
        />
        <Input
          text="Confirmação de senha"
          type="password"
          name="confirmpassword"
          placeholder="Confirme a sua senha"
          handleOnChange={handleChange}
        />

        <button
          type="submit"
          className="mt-4 bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-all shadow-md active:scale-95"
        >
          Cadastrar
        </button>
      </form>

      <p className="mt-6 text-center text-gray-600">
        Já tem uma conta?{" "}
        <Link to="/login" className="text-orange-600 font-bold hover:underline">
          Clique aqui.
        </Link>
      </p>
    </section>
  );
};

export default Register;
