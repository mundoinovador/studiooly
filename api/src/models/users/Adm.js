import mongoose from "mongoose";
import { UserBase } from "./UserBase.js";

const admSchema = new mongoose.Schema({
  ...UserBase,
});

export const Adm = mongoose.model("Adm", admSchema, "adm");
