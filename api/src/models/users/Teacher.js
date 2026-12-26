import mongoose from "mongoose";
import { UserBase } from "./UserBase.js";

const teacherSchema = new mongoose.Schema({
  ...UserBase,
});

export const Teacher = mongoose.model("Teacher", teacherSchema, "teacher");
