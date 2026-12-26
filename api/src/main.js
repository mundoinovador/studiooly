import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDB } from "./config/database.js";
import jwrRouter from "./routes/public/route.jwt.js";
import admRouter from "./routes/private/route.adm.js";

await connectDB();

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:4321",
  }),
);

// privado
app.use("/adm", admRouter);

// publico

// Valida token /jwt/validar
// Gera token /jwt/gerar-token | (verifica acesso e senha)
app.use("/jwt", jwrRouter);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
