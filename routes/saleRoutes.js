const router =
    require("express")
        .Router();

const ctrl =
    require(
        "../controllers/saleController"
    );

router.post(
    "/sales",
    ctrl.createSale
);

router.get(
    "/analytics",
    ctrl.analytics
);

router.get(
    "/analytics/revenue",
    ctrl.getRevenue
);

router.get(
    "/analytics/orders",
    ctrl.getOrders
);

router.get(
    "/analytics/dashboard",
    ctrl.getDashboard
);

module.exports =
    router;
