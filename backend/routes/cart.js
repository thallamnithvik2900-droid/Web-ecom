import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// POST /api/cart/validate — validates cart items (stock check) before checkout
router.post('/validate', async (req, res) => {
  try {
    const { items } = req.body;
    const results = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        results.push({ product: item.product, valid: false, message: 'Product not found' });
      } else if (product.stock < item.quantity) {
        results.push({ product: item.product, valid: false, message: `Only ${product.stock} in stock`, availableStock: product.stock });
      } else {
        results.push({ product: item.product, valid: true, price: product.price, name: product.name, image: product.image });
      }
    }

    const allValid = results.every(r => r.valid);
    res.json({ valid: allValid, items: results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
