require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const routes =
    require("./routes/saleRoutes");

const app = express();

app.use(express.json());

mongoose
    .connect(
        process.env.MONGO_URI
    )
    .then(() => {

        console.log(
            "Mongo Connected"
        );

    })
    .catch((err) => {

        console.log(err);

    });

app.use(
    "/api",
    routes
);

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `Running on ${process.env.PORT}`
        );

    });