const { HumanMessage, AIMessage } = require("@langchain/core/messages");
const model = require("../config/google");
const chatModel = require("../models/chat.model");
const userModel = require("../models/user.model");

async function message(req, res) {
  try {
    const { message, chatId } = req.body;
    let userId = req.user._id;
    const title = message.trim().slice(0, 50);
    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    let chat;

    if (chatId) {
      chat = await chatModel.findOne({
        _id: chatId,
        userId: userId,
      });

      if (!chat) {
        return res.status(404).json({
          success: false,
          message: "Chat not found",
        });
      }
    } else {
      chat = await chatModel.create({
        userId: req.user._id,
        messages: [],
        title: title,
      });
    }

    chat.messages.push({
      role: "user",
      content: message.trim(),
    });

    const conversation = chat.messages.map((msg) => {
      if (msg.role === "user") {
        return new HumanMessage(msg.content);
      }

      return new AIMessage(msg.content);
    });

    const response = await model.invoke(conversation);

    chat.messages.push({
      role: "assistant",
      content: response.content,
    });

    await chat.save();

    res.status(200).json({
      success: true,
      chatId: chat._id,
      reply: response.content,
    });
  } catch (error) {
    console.error("Chat API Error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function getChat(req, res) {
  try {
    const { chatId } = req.params;
    const userId = req.user._id;

    const chat = await chatModel.findOne({
      _id: chatId,
      userId: userId,
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    res.status(200).json({
      success: true,
      chat,
    });
  } catch (error) {
    console.error("Get Chat Error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function getAllChats(req, res) {
  try {
    const userId = req.user._id;

    const chats = await chatModel
      .find({ userId })
      .select("title createdAt updatedAt")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      chats,
    });
  } catch (error) {
    console.error("Get All Chats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function renameChat(req, res) {
  try {
    const userId = req.user._id;
    const { chatId } = req.params;
    const { newTitle } = req.body;

    if (!newTitle || !newTitle.trim()) {
      return res.status(400).json({
        success: false,
        message: "New title is required",
      });
    }

    const chat = await chatModel.findOneAndUpdate(
      {
        _id: chatId,
        userId: userId,
      },
      {
        $set: {
          title: newTitle.trim(),
        },
      },
      {
        new: true,
      },
    );

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Chat renamed successfully",
      chat,
    });
  } catch (error) {
    console.error("Rename Chat Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
}

async function deleteChat(req, res) {
  try {
    const { chatId } = req.params;
  const userId  = req.user._id;
  const chat = await chatModel.findOneAndDelete({
    _id: chatId,
    userId: userId,
  });

  if (!chat) {
    return res.status(404).json({
      message: "Chat not found",
    });
  }

  return res.status(200).json({
    message: "Chat deleted successfully",
  });
    
  } catch (error) {
    return res.status(500).json({
      message:"Something went wrong"
    })
    
  }
}

module.exports = { message, getChat, getAllChats, renameChat, deleteChat };
