import mongoose from "mongoose";

const aulasSchema = new mongoose.Schema({
  nome: String,
  dia: String,
  horario: String,
  professor: String,
  categoria: String,
  quantidade: Number,
});

export const Aulas = mongoose.model("Aulas", aulasSchema, "aulas");
