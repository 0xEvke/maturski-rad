const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');
require('dotenv').config();

const shopRoutes = require('./routes/shopRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'));

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use('/', shopRoutes);
app.use('/admin', adminRoutes);



app.listen(3000, () => {
    console.log('Server running on port 3000');
});
