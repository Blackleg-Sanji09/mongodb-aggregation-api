const mongoose =
    require("mongoose");

const saleSchema =
    new mongoose.Schema({

        product: String,

        category: String,

        quantity: Number,

        price: Number

    });

module.exports =
    mongoose.model(
        "Sale",
        saleSchema
    );