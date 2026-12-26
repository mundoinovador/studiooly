import axios from "axios";
import { useState, type ReactNode } from "react";

function Senha(): ReactNode {
  const [senha, setSenha] = useState("");

  function hundleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();

    const acesso = localStorage.getItem("acesso");

    axios
      .post("http://localhost:3000/jwt/gerar-token", { acesso, senha })
      .then((response) => {
        if (!response.data.error) {
          const tokenAcesso = response.data.message.token;

          localStorage.setItem("tokenAcesso", tokenAcesso);
          localStorage.setItem("tipo", response.data.message.tipo);

          window.open("/dashboard", "_self");
        }
      });
  }

  return (
    <form className="form-auth" onSubmit={hundleSubmit}>
      <input
        className="input-auth"
        type="password"
        placeholder="Digite sua senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        required
        autoFocus
      />
      <a className="link-auth text-center" href="/auth/recuperar">
        Preciso de uma senha nova
      </a>
      <input type="submit" value="Acessar" className="submit-auth" />
    </form>
  );
}

export default Senha;
