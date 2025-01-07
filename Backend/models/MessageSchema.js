import mongoose from "mongoose";
import validator from "validator";

const MessageSchema = new mongoose.Schema({
  firstName: {
    type: String,
    require: true,
    minLength: [3, "First Name Must Contain At Least 3 Character  "],
  },
  lastName: {
    type: String,
    require: true,
    minLength: [3, "Last Name Must Contain At Least 3 Character  "],
  },
  email: {
    type: String,
    require: true,
    validate: [validator.isEmail, "Please Provide Valid Email!"],
  },
  phone: {
    type: String,
    require: true,
    minLength: [11, "Phone Number Must Contain exact 11 Digit"],
    maxLength: [11, "Phone Number Must Contain exact 11 Digit"],
  },
  message: {
    type: String,
    require: true,
    minLength: [10, "message Must Contain At Least 10 Characters!"],
  },
});

export const Message = mongoose.model("Message", MessageSchema);
