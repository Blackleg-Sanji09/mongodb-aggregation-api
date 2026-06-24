module.exports = [

    {
        $group: {

            _id:
                "$category",

            totalOrders: {
                $sum: 1
            },

            revenue: {

                $sum: {

                    $multiply: [
                        "$price",
                        "$quantity"
                    ]

                }

            }

        }

    },

    {
        $match: {

            revenue: {
                $gte: 50000
            }

        }

    },

    {
        $project: {

            _id: 0,

            category:
                "$_id",

            totalOrders: 1,

            revenue: 1

        }

    },

    {
        $sort: {
            revenue: -1
        }
    }

];