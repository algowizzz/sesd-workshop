import { Schema, model, Document } from "mongoose";

export interface IStudent extends Document {
  name: string;
  email: string;
  age: number;
  course: string;
}

const studentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number },
    course: { type: String }
  },
  { timestamps: true }
);

export const Student = model<IStudent>("Student", studentSchema);
