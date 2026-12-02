const express=require('express')
const messageController = require('../controllers/chat.controller.js')
const authMiddleware = require('../middlewares/auth.middleware.js')


const router=express.Router()


router.post('/message',authMiddleware,messageController.message)
router.get("/getchats", authMiddleware, messageController.getAllChats);
router.get("/:chatId",authMiddleware,messageController.getChat)
router.put("/rename/:chatId", authMiddleware, messageController.renameChat);
router.delete("/:chatId", authMiddleware, messageController.deleteChat);

module.exports=router