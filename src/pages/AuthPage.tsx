import React, { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import AuthCard from "../components/AuthCard";
import AuthTitle from "../components/AuthTitle";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { loginUsuario } from "../api/api";

function AuthPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erros, setErros] = useState<{ email?: string; senha?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validar = () => {
    const novosErros: { email?: string; senha?: string } = {};

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      novosErros.email = "Digite um e-mail válido.";
    }

    if (!senha || senha.length < 4) {
      novosErros.senha = "A senha deve ter pelo menos 4 caracteres.";
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validar()) return;

  try {
    setIsSubmitting(true);
    const resultado = await loginUsuario(email, senha);

    if (resultado.sucesso) {
      alert("Login realizado com sucesso!");
      console.log("Usuário logado:", resultado.usuario);
    } else {
      alert(resultado.mensagem);
    }
  } finally {
    setIsSubmitting(false);
  }
};


return (
  <div className="flex flex-col flex-grow">
    <header>
      <Header />
    </header>

    <main className="flex-grow flex flex-col justify-center items-center px-4 pt-16">
      <div className="max-w-4xl w-full">
        <header className="text-center mb-6">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            Acesse sua conta
          </h1>
          <p className="text-lg text-gray-700">
            Faça login para continuar e aproveitar todos os recursos do sistema HC.
          </p>
        </header>

        <div className="flex justify-center">
          <AuthCard className="w-full max-w-xl p-10">  
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">Entrar</h2> 

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <InputField
                label="E-mail"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                helperText={erros.email || "Digite seu e-mail cadastrado"}
                variant="light"
              />

              <InputField
                label="Senha"
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                helperText={erros.senha || "Digite sua senha de acesso"}
                variant="light"
              />

              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            <p className="text-center text-sm text-gray-600 mt-4">
              Ainda não tem uma conta?{" "}
              <Link
                to="/register"
                className="text-sky-600 font-semibold hover:underline"
              >
                Cadastre-se
              </Link>
            </p>
          </AuthCard>
        </div>
      </div>
    </main>


  </div>
);

}

export default AuthPage;
