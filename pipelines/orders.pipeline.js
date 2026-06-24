module.exports = [

    {
        $group: {

            _id:
                "$category",

            totalOrders: {
                $sum: 1
            }

        }

    },

    {
        $project: {

            _id: 0,

            category:
                "$_id",

            totalOrders: 1

        }

    }

];