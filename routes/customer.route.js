const express = require("express");
const router = express.Router();

const customerController = require("../controllers/customer.controller");
const authMiddleware=require("../middleware/authz.middleware");

router.get("/",authMiddleware,customerController.getAllCustomer);
router.post("/create",authMiddleware,customerController.createCustomer);
router.put("/:id",authMiddleware, customerController.updateCustomer);
router.delete("/:id",authMiddleware,customerController.deleteCustomer);

module.exports=router;
