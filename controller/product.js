const Product = require('../models/product');
const { Op } = require('sequelize');

// ✅ Create a product
exports.createProduct = async (req, res) => {
  try {
    const { id, name, price, description } = req.body;

    const [product, created] = await Product.findOrCreate({
      where: { name }, // Unique field to check existence
      defaults: { id, price, description }
    });

    res.status(created ? 201 : 200).json({
      product,
      message: created ? "Product created" : "Product already exists"
    });
  } catch (err) {
    console.error("Creation error:", err);
    res.status(500).json({ error: "Creation failed" });
  }
};


// ✅ Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Fetching failed" });
  }
};

// ✅ Get one product by query (e.g., ?id=1)
exports.getOneProduct = async (req, res) => {
  try {
    const product = await Product.findOne({
      where: {
        id: req.query.id,
        name: req.query.name,
      },
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Fetching one product failed" });
  }
};

// ✅ Update product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description } = req.body;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    await product.update({ name, price, description });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
};

// ✅ Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: "Product not found" });

    await product.destroy();
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Deletion failed" });
  }
};

// ✅ Search product by price range and keyword
exports.searchProduct = async (req, res) => {
  try {
    const { keyword, minPrice, maxPrice } = req.query;

    const products = await Product.findAll({
      where: {
        name: {
          [Op.iLike]: `%${keyword || ''}%`,
        },
        price: {
          [Op.between]: [minPrice || 0, maxPrice || 10000],
        },
      },
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
};
