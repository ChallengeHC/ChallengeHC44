const BASE_URL = "http://localhost:8080"; 


export async function loginUsuario(email: string, senha: string) {
  try {
    const response = await fetch(`${BASE_URL}/usuarios`);
    const usuarios = await response.json();

    const usuarioEncontrado = usuarios.find(
      (u: any) => u.emailUsuario === email && u.senhaUsuario === senha
    );

    if (usuarioEncontrado) {
      return { sucesso: true, usuario: usuarioEncontrado };
    } else {
      return { sucesso: false, mensagem: "E-mail ou senha inválidos." };
    }
  } catch (error) {
    console.error("Erro ao fazer login:", error);
    return { sucesso: false, mensagem: "Erro de conexão com o servidor." };
  }
}


export async function cadastrarUsuario(
  nomeUsuario: string,
  emailUsuario: string,
  senhaUsuario: string,
  idadeUsuario: number
) {
  try {
    const response = await fetch(`${BASE_URL}/usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nomeUsuario,
        emailUsuario,
        senhaUsuario,
        idadeUsuario,
        dataCadastro: new Date().toISOString().split("T")[0],
      }),
    });

    if (!response.ok) throw new Error("Erro ao cadastrar usuário");
    return await response.json();
  } catch (error) {
    console.error("Erro ao cadastrar:", error);
    throw error;
  }
}

export default BASE_URL;
