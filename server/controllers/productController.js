const mongoose = require('mongoose');
const Product = require('../models/productModel');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;

        const keyword = req.query.keyword
            ? {
                name: {
                    $regex: req.query.keyword,
                    $options: 'i',
                },
            }
            : {};

        let products;
        let count;

        const isConnected = mongoose.connection.readyState === 1;

        if (isConnected) {
            try {
                count = await Product.countDocuments({ ...keyword });
                products = await Product.find({ ...keyword })
                    .limit(pageSize)
                    .skip(pageSize * (page - 1));
            } catch (dbError) {
                console.warn('DB Query Error, falling back to mock:', dbError.message);
                const mockProducts = require('../constants/productsData');
                products = mockProducts.filter(p => !req.query.keyword || p.name.toLowerCase().includes(req.query.keyword.toLowerCase()));
                count = products.length;
            }
        } else {
            console.warn('MongoDB not connected, using mock products.');
            const mockProducts = require('../constants/productsData');
            products = mockProducts.filter(p => !req.query.keyword || p.name.toLowerCase().includes(req.query.keyword.toLowerCase()));
            count = products.length;
        }

        res.json({ products, page, pages: Math.ceil(count / pageSize) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        let product;
        const isConnected = mongoose.connection.readyState === 1;

        if (isConnected) {
            try {
                product = await Product.findById(req.params.id);
            } catch (dbError) {
                console.warn('DB Detail Error, searching mock:', dbError.message);
                const mockProducts = require('../constants/productsData');
                product = mockProducts.find(p => p._id === req.params.id || p.name.toLowerCase().replace(/ /g, '-') === req.params.id);
            }
        } else {
            console.warn('MongoDB not connected, using mock detail.');
            const mockProducts = require('../constants/productsData');
            product = mockProducts.find(p => p._id === req.params.id || p.name.toLowerCase().replace(/ /g, '-') === req.params.id);
            if (!product) product = mockProducts[0];
        }

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
};
