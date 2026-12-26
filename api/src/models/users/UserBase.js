import mongoose from "mongoose";

const cursosConfirmados = new mongoose.Schema({
  id_curso: String,
});

const UserBase = {
  acesso: String,
  senha: String,
  tipo: String,
  email: String,
  nome: String,
  whatsapp: String,
};

export { cursosConfirmados, UserBase };
