import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import fishData from "../data/fishdata"

const Product = () => {
return (
    <>
        <Navbar />
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                        Our Fish Products
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600">
                        Best product quality in the market
                    </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {fishData.map((fish) => (
                        <div
                            key={fish.id}
                            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
                        >
                            <img
                                className="w-full h-48 sm:h-56 object-cover"
                                src={fish.image}
                                alt={fish.name}
                            />
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                                    {fish.name}
                                </h2>
                                <p className="text-gray-600">{fish.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <Footer />
    </>
)
}

export default Product