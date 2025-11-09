import React, { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";

const AuthPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const loginData = { email, senha };
    console.log("Dados de login:", loginData);
    alert("Login enviado! (Verifique o console para ver os dados)");
  };

  return (
    <div className="py-12 px-4 bg-sky-200"> 
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
            Acesse sua conta
          </h1>
          <p className="text-lg text-gray-700">
            Faça login para continuar e aproveitar todos os recursos do sistema HC.
          </p>
        </header>


        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto" 
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Entrar</h2>

          <div className="space-y-6">
            <InputField
              label="E-mail"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              helperText="Digite seu e-mail cadastrado."
            />

            <InputField
              label="Senha"
              id="senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              helperText="Digite sua senha de acesso."
            />
          </div>

          <div className="mt-8">
            <Button type="submit" fullWidth>
              Entrar
            </Button>
          </div>

          <p className="text-sm text-gray-600 text-center mt-6">
            Ainda não tem uma conta?{" "}
            <a href="#" className="text-sky-700 font-semibold hover:underline">
              Cadastre-se
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AuthPage;
