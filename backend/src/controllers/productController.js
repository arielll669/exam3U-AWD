import Product from '../models/Product.js';

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProductWithVAT = async (req, res) => {
  try {
    const { productId } = req.params;
    
    const product = await Product.findOne({ productId: parseInt(productId) });
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const vat = product.price * 0.15;
    const totalWithVAT = product.price + vat;

    res.status(200).json({
      productId: product.productId,
      name: product.name,
      description: product.description,
      price: product.price.toFixed(2),
      vat: vat.toFixed(2),
      totalWithVAT: totalWithVAT.toFixed(2)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const calculateVAT = async (req, res) => {
  try {
    const { productIds } = req.body;

    if (!productIds || productIds.length !== 5) {
      return res.status(400).json({ 
        message: 'Exactly 5 product IDs are required' 
      });
    }

    const products = await Product.find({ productId: { $in: productIds } });

    if (products.length !== 5) {
      return res.status(404).json({ 
        message: 'One or more products not found' 
      });
    }

    const total = products.reduce((sum, product) => sum + product.price, 0);

    const vat = total * 0.15;

    res.status(200).json({
      products: products.map(p => ({
        productId: p.productId,
        name: p.name,
        price: p.price
      })),
      total: total.toFixed(2),
      vat: vat.toFixed(2)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};