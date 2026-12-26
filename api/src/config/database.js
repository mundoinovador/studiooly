import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado!");
  } catch (error) {
    console.log("Erro ao conectar no MongoDB:", error);
    process.exit(1);
  }
}
