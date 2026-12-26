import { Aulas } from "../models/aulas/Aulas.js";

export async function criarAula({
  nome,
  dia,
  horario,
  professor,
  categoria,
  quantidade,
}) {
  try {
    if (!nome || !dia || !horario || !professor || !categoria || !quantidade) {
      return {
        error: true,
        message: "Todos os campos são obrigatórios",
      };
    }

    if (!["segunda", "terça", "quarta", "quinta", "sexta"].includes(dia)) {
      return {
        error: true,
        message: "O dia deve ser segunda, terça, quarta, quinta ou sexta",
      };
    }

    const aula = await Aulas.create({
      nome,
      dia,
      horario,
      professor,
      categoria,
      quantidade,
    });

    return aula;
  } catch (error) {
    throw new Error(error.message);
  }
}
