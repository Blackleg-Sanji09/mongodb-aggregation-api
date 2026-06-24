module.exports = [

    {
        $group: {

            _id:
                "$category",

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

            revenue: 1

        }

    },

    {
        $sort: {
            revenue: -1
        }
    }

];