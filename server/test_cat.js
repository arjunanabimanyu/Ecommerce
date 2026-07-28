const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const rawCat = 'fashion-apparel';
  const catDoc = await Category.findOne({
    $or: [
      { slug: rawCat.toLowerCase() },
      { name: { $regex: new RegExp(`^${rawCat}$`, 'i') } }
    ]
  });
  console.log('catDoc found:', catDoc);
  const catName = catDoc ? catDoc.name : rawCat;
  const prods = await Product.find({ category: catName });
  console.log('Found prods count:', prods.length, prods.map(p => p.name));
  process.exit(0);
});
