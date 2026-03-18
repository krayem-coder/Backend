const express = require("express");
const router = express.Router();
const controller = require("../controllers/table.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");
const { adminOnly } = require("../middlewares/role.middleware");

router.get("/", authMiddleware, controller.getAll);
router.get("/:id", authMiddleware, controller.getOne);
router.post("/", controller.create);
router.put("/:id", authMiddleware, adminOnly, controller.update);
router.delete("/:id", authMiddleware, adminOnly, controller.remove);
router.get("/capacity/:min", authMiddleware, controller.getbycapacity);
router.delete("/capacity/:id", authMiddleware, adminOnly, controller.removebycapacity);

module.exports = router;