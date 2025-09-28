import express from "express";
const msgRouter = express.Router();

import { createMessage, deleteMessage, getMessages } from "../../controller/message.controller.js";

// Routes
msgRouter.route("/messages").post(createMessage);
msgRouter.route("/:userId").get(getMessages);
msgRouter.route("/:messageId").delete(deleteMessage);

export default msgRouter;