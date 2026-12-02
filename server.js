import express from "express";
const app = express();
app.use(express.json());
const products = [];
app.post("/products", (req, res) => {
    const newProduct = req.body;
    products.push(newProduct);
    res.status(201).json({
        message: "Product created successfully",
        data: newProduct
    });
});
app.get("/products", (req, res) => {
    res.status(200).json({
        message: "All products fetched successfully",
        data: products
    });
});
app.get("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (id < 0 || id >= products.length) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    res.status(200).json({
        message: "Product fetched successfully",
        data: products[id]
    });
});
app.put("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (id < 0 || id >= products.length) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    products[id] = req.body;
    res.status(200).json({
        message: "Product updated successfully",
        data: products[id]
    });
});
app.delete("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);
    if (id < 0 || id >= products.length) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    const deletedProduct = products.splice(id, 1);
    res.status(200).json({
        message: "Product deleted successfully",
        data: deletedProduct[0]
    });
});
app.listen(4000, () => {
    console.log("Server running on http://localhost:4000");
});