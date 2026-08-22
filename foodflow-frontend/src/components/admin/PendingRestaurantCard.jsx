function PendingRestaurantCard({

    restaurant,

    onApprove,

    onReject,

    onBlock,

    onUnblock

}) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <div className="flex justify-between items-start">

                <div>

                    <h2 className="text-2xl font-bold">

                        {restaurant.name}

                    </h2>

                    <p className="text-gray-600 mt-2">

                        {restaurant.description}

                    </p>

                    <p className="mt-2">

                        <span className="font-semibold">

                            Address :

                        </span>

                        {" "}

                        {restaurant.address}

                    </p>

                    <p className="mt-2">

                        <span className="font-semibold">

                            Phone :

                        </span>

                        {" "}

                        {restaurant.phone}

                    </p>

                    <p className="mt-2">

                        <span className="font-semibold">

                            Status :

                        </span>

                        <span className="ml-2 text-orange-500 font-bold">

                            {restaurant.status}

                        </span>

                    </p>

                </div>

                <div className="flex flex-col gap-3">

                    <button
                        onClick={() => onApprove(restaurant.id)}
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                    >
                        Approve
                    </button>

                    <button
                        onClick={() => onReject(restaurant.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                    >
                        Reject
                    </button>

                    <button
                        onClick={() => onBlock(restaurant.id)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg"
                    >
                        Block
                    </button>

                    <button
                        onClick={() => onUnblock(restaurant.id)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
                    >
                        Unblock
                    </button>

                </div>

            </div>

        </div>

    );

}

export default PendingRestaurantCard;