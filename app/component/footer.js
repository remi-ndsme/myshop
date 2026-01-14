export default function Footer() {

    return (
        <>
            <footer className="bg-gray-800 text-white py-8">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold mb-4">About Us</h3>
                            <p className="text-gray-300">We are a company dedicated to providing the best products and services.</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li><a href="#" className="text-gray-300 hover:text-white">Home</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">Products</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">Services</a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
                            <p className="text-gray-300">Email: info@example.com</p>
                            <p className="text-gray-300">Phone: +123 456 7890</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
                            <ul className="flex space-x-4">
                                <li><a href="#" className="text-gray-300 hover:text-white"><i>Facebook</i></a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white"><i>Twitter</i></a></li>
                                <li><a href="#" className="text-gray-300 hover:text-white"><i>Instagram</i></a></li>
                            </ul>
                        </div>

                    </div>

                    {/* Copyright */}
                    <div className="mt-8 pt-6 border-t border-gray-700 text-center">
                        &copy; {new Date().getFullYear()} Faisal Ahmad. All rights reserved.
                    </div>

                </div>

            </footer>

        </>
    );
}