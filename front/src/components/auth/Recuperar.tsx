import type { ReactNode } from "react";

function Recuperar(): ReactNode {
  return (
    <form className="form-auth">
      <input
        className="input-auth mb-8!"
        type="email"
        placeholder="Digite seu email"
        required
        autoFocus
      />
      <div className="flex flex-col gap-4">
        <input type="submit" value="Recuperar" className="submit-auth" />
        <a className="submit-auth text-center" href="/auth">
          Voltar
        </a>
      </div>
    </form>
  );
}

export default Recuperar;
