const Sale =
    require("../models/Sale");

const analyticsPipeline =
    require(
        "../pipelines/sales.pipeline"
    );

const revenuePipeline =
    require(
        "../pipelines/revenue.pipeline"
    );

const ordersPipeline =
    require(
        "../pipelines/orders.pipeline"
    );

const dashboardPipeline =
    require(
        "../pipelines/dashboard.pipeline"
    );

exports.createSale =
    async (req, res) => {

        try {

            const sale =
                await Sale.create(
                    req.body
                );

            res
                .status(201)
                .json(
                    sale
                );

        }

        catch (err) {

            res
                .status(500)
                .json({
                    message:
                        err.message
                });

        }

    };

exports.analytics =
    async (req, res) => {

        try {

            const result =
                await Sale.aggregate(
                    analyticsPipeline
                );

            res.json(
                result
            );

        }

        catch (err) {

            res
                .status(500)
                .json({
                    message:
                        err.message
                });

        }

    };

exports.getRevenue =
    async (req, res) => {

        try {

            const result =
                await Sale.aggregate(
                    revenuePipeline
                );

            res.json(
                result
            );

        }

        catch (err) {

            res
                .status(500)
                .json({
                    message:
                        err.message
                });

        }

    };

exports.getOrders =
    async (req, res) => {

        try {

            const result =
                await Sale.aggregate(
                    ordersPipeline
                );

            res.json(
                result
            );

        }

        catch (err) {

            res
                .status(500)
                .json({
                    message:
                        err.message
                });

        }

    };

exports.getDashboard =
    async (req, res) => {

        try {

            const result =
                await Sale.aggregate(
                    dashboardPipeline
                );

            res.json(
                result
            );

        }

        catch (err) {

            res
                .status(500)
                .json({
                    message:
                        err.message
                });

        }

    };
