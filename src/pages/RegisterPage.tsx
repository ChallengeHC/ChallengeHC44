import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import InputField from "../components/InputField";
import Button from "../components/Button";
import AuthCard from "../components/AuthCard";
import AuthTitle from "../components/AuthTitle";
import { Link } from "react-router-dom";



function RegisterPage() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  const [erros, setErros] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const validar = () => {
    const novosErros = { nome: "", email: "", senha: "", confirmarSenha: "" };

    if (form.nome.trim().length < 3)
      novosErros.nome = "O nome deve ter pelo menos 3 caracteres.";

    if (!/^\S+@\S+\.\S+$/.test(form.email))
      novosErros.email = "Digite um e-mail válido.";

    if (form.senha.length < 4)
      novosErros.senha = "A senha deve ter pelo menos 4 caracteres.";

    if (form.confirmarSenha !== form.senha)
      novosErros.confirmarSenha = "As senhas não conferem.";

    setErros(novosErros);
    return Object.values(novosErros).every((erro) => erro === "");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validar()) return;

  setIsSubmitting(true);

  try {
    const response = await api.post("/usuarios", {
      nomeUsuario: form.nome,
      emailUsuario: form.email,
      senhaUsuario: form.senha,
      idadeUsuario: 0, 
      dataCadastro: new Date().toISOString().split("T")[0],
    });

    console.log("✅ Usuário cadastrado:", response.data);
    alert("Usuário cadastrado com sucesso!");

    setForm({ nome: "", email: "", senha: "", confirmarSenha: "" });
  } catch (error) {
    console.error("❌ Erro ao cadastrar:", error);
    alert("Erro ao cadastrar o usuário. Verifique o console.");
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <div className="flex flex-col flex-grow">
      <Header />

      <main className="flex-grow flex flex-col justify-center items-center px-4 pt-16">
        <div className="max-w-4xl w-full">
          <header className="text-center mb-6">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              Crie sua conta
            </h1>
            <p className="text-lg text-gray-700">
              Preencha os campos abaixo para se cadastrar no sistema HC.
            </p>
          </header>

          <div className="flex justify-center">
            <AuthCard>
               <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">Cadastro</h2>

              <form className="flex flex-col gap-4 mt-4" onSubmit={handleSubmit}>
                <InputField
                  label="Nome"
                  id="nome"
                  type="text"
                  value={form.nome}
                  onChange={handleChange}
                  helperText={erros.nome || "Digite seu nome completo"}
                  variant="light"
                />

                <InputField
                  label="E-mail"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  helperText={erros.email || "Digite seu e-mail válido"}
                  variant="light"
                />

                <InputField
                  label="Senha"
                  id="senha"
                  type="password"
                  value={form.senha}
                  onChange={handleChange}
                  helperText={erros.senha || "Crie uma senha segura"}
                  variant="light"
                />

                <InputField
                  label="Confirmar Senha"
                  id="confirmarSenha"
                  type="password"
                  value={form.confirmarSenha}
                  onChange={handleChange}
                  helperText={erros.confirmarSenha || "Repita sua senha"}
                  variant="light"
                />

                <Button type="submit" fullWidth disabled={isSubmitting}>
                  {isSubmitting ? "Cadastrando..." : "Cadastrar"}
                </Button>
              </form>

              <p className="text-center text-sm text-gray-600 mt-4">
                Já tem uma conta?{" "}
                <Link
                  to="/auth"
                  className="text-sky-600 font-semibold hover:underline"
                >
                  Entrar
                </Link>
              </p>
            </AuthCard>
          </div>
        </div>
      </main>

    </div>
  );
}

export default RegisterPage;
