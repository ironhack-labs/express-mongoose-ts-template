
import { Schema, model } from "mongoose";

//TODO ❗ Example of a User Model. Adapt the fields to your project.

// ℹ️ Define the structure and validation rules for User documents.
const userSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required."],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required."],
    },
  },
  {
    // ℹ️ Automatically add createdAt and updatedAt fields to each document.
    timestamps: true,
  }
);

// ℹ️ Create and export the User model based on the schema.
const User = model("User", userSchema);

export default User;
