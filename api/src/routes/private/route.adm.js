import { Router } from "express";
import { validateToken } from "../../services/service.jwt.js";
import { criarAula } from "../../services/service.aulas.js";

const admRouter = Router();

// nova aula
admRouter.post("/nova-aula", async (req, res) => {
  const { token, nome, dia, horario, professor, categoria, quantidade } =
    req.body;

  const validate = validateToken(token);

  if (!validate) {
    return res.status(401).json({
      error: true,
      message: "Acesso não encontrado",
    });
  }

  const aula = await criarAula({
    nome,
    dia,
    horario,
    professor,
    categoria,
    quantidade,
  });

  if (aula.error) {
    return res.status(400).json({
      error: true,
      message: aula.message,
    });
  }

  console.log(aula);

  return res.status(200).json({
    error: false,
    message: {
      aula,
    },
  });
});

// recuperar senha
// novo usuário
// gerenciar categoria
// notificações

export default admRouter;
