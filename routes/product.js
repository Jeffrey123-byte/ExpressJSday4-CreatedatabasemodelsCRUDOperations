const express = require("express");
const router = express.Router();
const productController = require("../controller/product");

router.post("/create", productController.createProduct);
router.get("/get", productController.getAllProducts);
router.get("/get/one", productController.getOneProduct);
router.put("/update/:id", productController.updateProduct);
router.delete("/delete/:id", productController.deleteProduct);
router.get("/search", productController.searchProduct);

module.exports = router;
