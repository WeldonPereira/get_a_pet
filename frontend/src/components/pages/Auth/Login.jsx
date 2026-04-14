import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Input from "../../form/Input";

import { Context } from "../../../context/UserContext";

const Login = () => {
  const [user, setUser] = useState({});
  const { login } = useContext(Context);

  function handleChange(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    login(user);
  }

  return (
    <section className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-10">
      <h1 className="text-3xl font-bold text-center mb-2 font-['Quicksand'] text-gray-800">
        Login
      </h1>
      <p className="text-gray-500 text-center mb-8 text-sm">
        Que bom ver você de novo! Entre para cuidar dos seus pets.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col">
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

        <button
          type="submit"
          className="mt-4 bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-all shadow-md active:scale-95"
        >
          Entrar
        </button>
      </form>

      <p className="mt-6 text-center text-gray-600">
        Ainda não tem conta?{" "}
        <Link
          to="/register"
          className="text-orange-600 font-bold hover:underline"
        >
          Clique aqui.
        </Link>
      </p>
    </section>
  );
};

export default Login;
