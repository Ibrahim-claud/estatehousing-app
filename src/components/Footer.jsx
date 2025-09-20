import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <div className="font-lora">
        <div className="bg-black mt-32 w-full">
            <div className="1000<:w-[950px] m-auto py-20 text-white grid grid-cols-5 gap-10">
                <p className="text-2xl">Estate Apartments</p>

                <div className="flex flex-col gap-3">
                    <Link to='/about' className="hover:text-red-500">About</Link>
                    <Link to='/apartments' className="hover:text-red-500">Apartments</Link>
                    <Link to='/contact' className="hover:text-red-500">Contact</Link>
                    <Link to='/blog' className="hover:text-red-500">Blog</Link>
                </div>

                <div className="flex flex-col gap-3">
                    <Link className="hover:text-red-500" to='/'>Facebook</Link>
                    <Link className="hover:text-red-500" to='/'>Instagram</Link>
                    <Link className="hover:text-red-500" to='/'>Twitter</Link>
                    <Link className="hover:text-red-500" to='/'>LinkedIn</Link>
                </div>

                <div className="flex flex-col gap-3">
                    <Link className="hover:text-red-500" to='/'>Privacy Policy</Link>
                    <Link className="hover:text-red-500" to='/'>Terms of Service</Link>
                </div>

                <div>
                    <select className="bg-gray-800 text-xs py-3 px-6"
                        id="type"
                        name="type">
                        <option value="Full-Time">ENG</option>
                        <option value="Part-Time">FRN</option>
                    </select>
                </div>
            </div>

            <div className="w-[950px] m-auto border-t border-white">
                <p className="text-center text-xs py-5 text-white">
                    &copy; 2025 Estate Apartments. All rights reserved.
                </p>
            </div>
        </div>
    </div>
  )
}

export default Footer