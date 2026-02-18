import Navbar from "../components/Navbar"
import ThreeDImage from "../components/Images"
import Footer from "../components/Footer"


const Home = () => {
return (
    <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
            {/* Hero Section */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center text-slate-800 mb-3 sm:mb-4">
                        Welcome to KD Fish Farming
                    </h1>
                    <p className="text-center text-base sm:text-lg md:text-xl text-slate-600 mb-8 sm:mb-12">
                        Premium sustainable aquaculture solutions
                    </p>
                </div>
            </div>

            {/* Features Section */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12">
                        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 text-center">
                            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🐟</div>
                            <h3 className="text-lg sm:text-xl font-bold text-teal-700 mb-2">Best Fish</h3>
                            <p className="text-sm sm:text-base text-slate-600">Premium quality fish species for optimal growth</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 text-center">
                            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">❄️</div>
                            <h3 className="text-lg sm:text-xl font-bold text-blue-700 mb-2">Fresh</h3>
                            <p className="text-sm sm:text-base text-slate-600">Guaranteed fresh delivery from farm to table</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 text-center">
                            <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">✓</div>
                            <h3 className="text-lg sm:text-xl font-bold text-indigo-700 mb-2">Quality</h3>
                            <p className="text-sm sm:text-base text-slate-600">Certified quality standards and best practices</p>
                        </div>
                    </div>

                    {/* 3D Image */}
                    <ThreeDImage />
                </div>
            </div>
        </div>
        <Footer />
    </>
)
}

export default Home