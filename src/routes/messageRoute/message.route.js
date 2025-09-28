import express from "express";
const msgRouter = express.Router();

import { createMessage, deleteMessage, getMessages } from "../../controller/message.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";
import { upload } from "../../middleware/multer.middleware.js";

msgRouter.route("/messages").post(authenticate,upload.single("file"),createMessage);
msgRouter.route("/:userId").get(authenticate,getMessages);
msgRouter.route("/:messageId").delete(authenticate,deleteMessage);


export default msgRouter;