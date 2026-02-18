import Footer from "../components/Footer"
import Navbar from "../components/Navbar"


const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-linear-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">Contact Us</h1>
          <p className="text-lg text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We'd love to hear from you! Get in touch with us for any questions or inquiries.
          </p>
          
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto space-y-6">
            <div className="flex items-center space-x-4">
              <span className="text-2xl">📧</span>
              <div>
                <p className="text-sm text-gray-500 font-semibold">Email</p>
                <a href="mailto:kdfishfarming13@gmail.com" className="text-blue-600 hover:underline font-medium">
                  kdfishfarming13@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-2xl">📱</span>
              <div>
                <p className="text-sm text-gray-500 font-semibold">Phone</p>
                <a href="https://wa.me/917862045218?text=Hello%20I%20want%20to%20inquire" className="text-blue-600 hover:underline font-medium">
                  +91 7862 045 218
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-2xl">📍</span>
              <div>
                <p className="text-sm text-gray-500 font-semibold">Address</p>
                <p className="text-gray-700 font-medium">123 Fish Street, Aquaville</p>
              </div>
            </div>

            <a href="https://wa.me/917862045218?text=Hello%20I%20want%20to%20inquire" className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold text-center hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Contact