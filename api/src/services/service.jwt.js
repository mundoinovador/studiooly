import jwt from "jsonwebtoken";
import { Aluno } from "../models/users/Aluno.js";
import { Adm } from "../models/users/Adm.js";
import { Teacher } from "../models/users/Teacher.js";

const SECRET = process.env.JWT_SECRET;

export async function searchByAcess(acesso) {
  const modelos = [Aluno, Adm, Teacher];

  for (const modelo of modelos) {
    const usuario = await modelo.findOne({ acesso });
    if (usuario) {
      return usuario;
    }
  }

  return null;
}

// Verifica acesso e senha
export async function checkAcess(acesso, senha) {
  const acessoUser = await searchByAcess(acesso);

  if (!acessoUser) return false;

  if (acessoUser.senha === senha) {
    return acessoUser.tipo;
  }

  return false;
}

// Gera o token caso o login esteja ok
export function generateToken(payload) {
  return jwt.sign(payload, SECRET, {
    expiresIn: "1d",
  });
}

// Valida token durante uso
export function validateToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (error) {
    return null;
  }
}
