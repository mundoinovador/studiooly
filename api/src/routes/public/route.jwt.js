import { Router } from "express";
import {
  checkAcess,
  generateToken,
  searchByAcess,
  validateToken,
} from "../../services/service.jwt.js";

const jwrRouter = Router();

jwrRouter.post("/gerar-token", async (req, res) => {
  try {
    const { acesso, senha } = req.body;

    const tipo = await checkAcess(acesso, senha);

    if (!tipo) {
      return res.status(401).json({
        error: true,
        message: "Login inválido",
      });
    }

    const token = generateToken({ acesso, tipo });

    return res.status(200).json({
      error: false,
      message: { token, tipo },
    });
  } catch (error) {
    return res.status(500).json({
      error: true,
      message: "Erro interno ao realizar login",
    });
  }
});

jwrRouter.post("/validar", async (req, res) => {
  const { token } = req.body;

  const validate = validateToken(token);

  if (!validate) {
    return res.status(401).json({
      error: true,
      message: "Acesso não encontrado",
    });
  }

  const usuario = await searchByAcess(validate.acesso);
  console.log(usuario);

  return res.status(200).json({
    error: false,
    message: {
      acesso: validate.acesso,
      tipo: usuario.tipo,
    },
  });
});

export default jwrRouter;
