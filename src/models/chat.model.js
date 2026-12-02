const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    //   required: true,
    },

    userId: {
      type: mongoose.Schema.ObjectId,
      ref: "user",
      required: true,
    },
    messages: [
      {
        role: {
          type: String,
          enum: ["user", "assistant"],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

const chatModel = mongoose.model("chat", chatSchema);

module.exports = chatModel;
