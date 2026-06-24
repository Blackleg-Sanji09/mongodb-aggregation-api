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
        $project: {

            _id: 0,

            category:
                "$_id",

            totalOrders: 1,

            revenue: 1

        }

    }

];