const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Checkout POST
router.post('/checkout', (req, res) => {
    const { name, address, card, cvv } = req.body;
    let error = null;
    let success = null;
    if (!name || !address || !card || !cvv) {
        error = 'Sva polja su obavezna!';
    } else if (!/^\d{16}$/.test(card)) {
        error = 'Broj kartice mora imati tačno 16 cifara!';
    } else if (!/^\d{3}$/.test(cvv)) {
        error = 'CVV mora imati tačno 3 cifre!';
    }
    if (error) {
        return res.render('checkout', { error });
    }
    // Uspešno poruceno, ocisti korpu
    req.session.cart = [];
    success = 'Uspešno ste poručili!';
    res.render('checkout', { success });
});

router.get('/checkout', (req, res) => {
    res.render('checkout');
});

router.get('/about', (req, res) => {
    res.render('about');
});

router.get('/', async (req, res) => {
    const products = await Product.find();
    const cartIds = req.session.cart || [];
    const cartProducts = cartIds.length > 0 ? await Product.find({ _id: { $in: cartIds } }) : [];
    res.render('index', { products, cartProducts });
});

router.get('/shop', async (req, res) => {
    const products = await Product.find();
    const cartIds = req.session.cart || [];
    const cartProducts = cartIds.length > 0 ? await Product.find({ _id: { $in: cartIds } }) : [];
    res.render('shop', { products, cartProducts });
});


router.post('/cart/add/:id', (req, res) => {
    if (!req.session.cart) req.session.cart = [];
    const id = req.params.id;
    if (!req.session.cart.includes(id)) req.session.cart.push(id);
    res.redirect('/shop');
});

router.get('/cart', async (req, res) => {
    const cartIds = req.session.cart || [];
    const products = await Product.find({ _id: { $in: cartIds } });
    res.render('cart', { products });
});

router.post('/cart/remove/:id', (req, res) => {
    if (!req.session.cart) req.session.cart = [];
    req.session.cart = req.session.cart.filter(pid => pid !== req.params.id);
    res.redirect('/cart');
});

module.exports = router;
