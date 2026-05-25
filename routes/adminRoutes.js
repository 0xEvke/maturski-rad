
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');



router.get('/dashboard', async (req, res) => {
    try {
        const products = await Product.find();
        res.render('admin/dashboard', { products });
    } catch (err) {
        res.render('admin/dashboard', { products: [] });
    }
});


router.get('/add-product', (req, res) => {
    res.render('admin/add-product');
});



router.post('/add-product', async (req, res) => {
    const { name, price, description, image } = req.body;
    try {
        await Product.create({ name, price, description, image });
        res.redirect('/admin/dashboard');
    } catch (err) {
        res.status(500).send('Greška pri dodavanju proizvoda: ' + err.message);
    }
});

router.get("/delete-product/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect("/admin/dashboard");
  } catch (err) {
    res.status(500).send("Greška");
  }
});

module.exports = router;
