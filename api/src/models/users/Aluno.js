import mongoose from "mongoose";
import { UserBase, cursosConfirmados } from "./UserBase.js";

const alunoSchema = new mongoose.Schema({
  ...UserBase,
  categoria: String,
  pausaPorDia: Number, // aqui pode ir de 0 até a quantidade de dias de castigo para quem não paga
  status: Boolean, // Status de pagamento
  faltas: [cursosConfirmados], // Só perde a falta depois de pagar e fazer aula de recuperação
  confirmado: [cursosConfirmados], // aulas confirmadas
});

export const Aluno = mongoose.model("Aluno", alunoSchema, "student");
