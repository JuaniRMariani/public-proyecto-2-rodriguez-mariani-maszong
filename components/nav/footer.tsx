import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 ">
      <div className="max-w-7xl mx-auto items-center flex flex-col px-4">
          <div className="flex items-center">
            <div className="group flex items-center">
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
          </div>          
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ClimbGear. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
