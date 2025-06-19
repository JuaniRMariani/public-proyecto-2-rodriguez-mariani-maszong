import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="group flex items-center space-x-2 mb-4">
              <Image
                src="/carabiner_icon.svg"
                alt="ClimbGear Logo"
                width={40}
                height={40}
                className="h-8 w-8 sm:h-12 sm:w-12 transition-transform duration-200 group-hover:rotate-12"
              />
              <span className="text-2xl font-bold hidden sm:block hover:text-green-600 transition-colors duration-200">
                ClimbGear
              </span>
            </div>
            <p className="text-gray-400">Your trusted partner for climbing adventures.</p>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Products</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Ropes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Harnesses
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Hardware
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Safety Gear
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Size Guide
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ClimbGear. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
