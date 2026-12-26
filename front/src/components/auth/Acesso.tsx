import { useState, type ReactNode } from "react";

function Acesso(): ReactNode {
  const [acesso, setAcesso] = useState("");

  function handleSubmit(e: { preventDefault: () => void }): void {
    e.preventDefault();

    localStorage.setItem("acesso", acesso);

    window.open("/auth/senha", "_self");
  }

  return (
    <form className="form-auth" onSubmit={handleSubmit}>
      <input
        className="input-auth"
        type="text"
        placeholder="Digite seu acesso"
        value={acesso}
        onChange={(e) => setAcesso(e.target.value)}
        required
        autoFocus
      />
      <a className="link-auth text-center" href="/auth/recuperar">
        Não tenho um acesso
      </a>
      <input type="submit" value="Continuar" className="submit-auth" />
    </form>
  );
}

export default Acesso;
