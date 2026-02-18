import Footer from "../components/Footer"
import Navbar from "../components/Navbar"


const About = () => {
  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-6">About KD Fish Farming</h1>
          <p className="text-lg text-center text-gray-600 mb-12">
            A leading fish farming company dedicated to providing high-quality, sustainable fish products to customers across India.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="border-l-4 border-blue-500 pl-6">
              <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
              <p className="text-gray-700">
                To provide sustainable and high-quality fish products while promoting responsible aquaculture practices.
              </p>
            </div>
            <div className="border-l-4 border-green-500 pl-6">
              <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
              <p className="text-gray-700">
                To be the most trusted and innovative fish farming company in the industry, delivering exceptional value to our customers and stakeholders.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default About