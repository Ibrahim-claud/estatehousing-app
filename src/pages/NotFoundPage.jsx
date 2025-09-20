import Navbar from "../components/Navbar"
import { Link } from "react-router-dom"
import { FaRegFrownOpen, FaArrowLeft } from "react-icons/fa";

const NotFoundPage = () => {
  return (
    <>
    {/*===== Navbar =====*/}
    <Navbar isBorder={true}/>

    <div className="text-center mt-40 font-lora">
        <div className="flex justify-center">
        <FaRegFrownOpen className="text-6xl"/>
        </div>
        <p className="text-9xl">
            404
        </p>

        <p>
            Page not Found
        </p>
        
        <Link to="/" className="text-blue-700">
        <div className="flex items-center justify-center">
        <FaArrowLeft />
        <p className="ml-3">Back to Home Page</p>
        </div>
        
        </Link>
    </div>


    
    </>
  )
}

export default NotFoundPage