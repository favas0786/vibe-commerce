const axios = require('axios');

let productCache = null;

const fetchAndCacheProducts = async () => {
  try {
    const { data } = await axios.get('https://fakestoreapi.com/products');
    
    const formattedData = data.map(p => ({
        id: p.id,      
        name: p.title,  
        price: p.price,
        image: p.image  
    }));
    
    productCache = formattedData; 
    return productCache;
  } catch (error) {
    console.error('Error fetching from Fake Store API:', error.message);
    return null;
  }
};

const getProducts = async (req, res) => {
  let products = productCache;
  if (!products) {
    products = await fetchAndCacheProducts();
  }

  if (products) {
    res.json(products);
  } else {
    res.status(500).json({ message: 'Failed to fetch products' });
  }
};

const getProductById = async (productId) => {
    let products = productCache;
    if (!products) {
      products = await fetchAndCacheProducts();
    }
    
    if (!products) return null;

    
    return products.find(p => p.id == productId);
};

module.exports = {
  getProducts,
  getProductById 
};