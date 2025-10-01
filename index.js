const express = require('express')
const products = require('./data/products')

const app = express()
const port = 3000

//http://localhost:3000/
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to my API',
    timestamp: new Date().toISOString(),
    status: 'OK'
    
  })
})


app.get('/products', (req, res) => {
    res.json({
        message: 'List of products',
        timestamp: new Date().toISOString(),
        status: 'OK',
        products: products

    });

});


app.get('/products/:id', (req, res) => {
   const { id } = req.params;
    const product = products.find((product)=> product.id === id);
    if (!product) {
        return res.status(404).json({
            message: 'Product not found',
            timestamp: new Date().toISOString(),
            status: 'Not Found'
        });
    }
    res.json({
        message: 'Product found',
        timestamp: new Date().toISOString(),
        status: 'OK',
        product: product
    });
});

app.use(express.json());
    app.use((req, res, next) => {
    res.heade("Access-Control-Allow-Origin", "*")
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
    res.header("Access-Control-Allow-Headers", "content-type")
    next()
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
