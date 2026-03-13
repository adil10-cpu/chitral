const brand = require('../constants/brand');

const products = [
    {
        name: 'Premium Velvet Bangle Set',
        brand: brand.name,
        category: 'Accessories',
        description: 'A luxurious set of velvet-textured bangles in various vibrant colors.',
        price: 850,
        countInStock: 20,
        rating: 4.7,
        numReviews: 5,
        images: ['/images/products/bangles1.jpg'],
    },
    {
        name: 'Artisan Glass Bangles in Wooden Box',
        brand: brand.name,
        category: 'Accessories',
        description: 'Handcrafted glass bangles beautifully presented in a wooden box.',
        price: 950,
        countInStock: 15,
        rating: 4.8,
        numReviews: 12,
        images: ['/images/products/bangles2.jpg'],
    },
    {
        name: 'Traditional Stand Bangle Collection',
        brand: brand.name,
        category: 'Accessories',
        description: 'A curated collection of traditional bangles displayed on a stylish stand.',
        price: 1200,
        countInStock: 10,
        rating: 4.9,
        numReviews: 18,
        images: ['/images/products/bangles3.jpg'],
    },
    {
        name: 'Assorted Colorful Bangle Basket',
        brand: brand.name,
        category: 'Accessories',
        description: 'A vibrant mix of assorted glass bangles in a traditional basket.',
        price: 750,
        countInStock: 30,
        rating: 4.5,
        numReviews: 22,
        images: ['/images/products/bangles4.jpg'],
    }
];

module.exports = products;
