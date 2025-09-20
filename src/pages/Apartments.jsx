{/*===== Import Components =====*/}
import Navbar from "../components/Navbar";
import ApartmentDetails from "../components/ApartmentDetails";
import Footer from "../components/Footer";
import Contact from "../components/Contact";


const Apartments = () => {

   



  return (
    <>
    <div className="bg-[url('./assets/image/bg-img4.jpg')] bg-cover bg-center h-[500px] w-full bg-no-repeat bg-fixed">
        <Navbar isActive={true} isBorder={false}/>

        <div className="text-center text-6xl text-white font-lora pt-36">
            <h3>
                Apartments
            </h3>
        </div>
    </div>

    {/* ======= About Section ======= */}
    <div className="font-lora my-32">
        <div className="flex gap-44 w-[950px]  m-auto font-lora">
            <p className="text-gray-600 text-xs">
                ABOUT
            </p>

            <div>
                <p className="">Wether you looking for a spacious home for your family or a luxurious retreat for 
                  for you and your closest friends, our modern apartments are sure to exceed your expectation. from 
                  the elegant design to the cutting-edge technology, everything our this apartment is designed to 
                  provide you with the ultimate living experience.
                </p>
            </div>
        </div>
    </div>

    {/* ======= Apartment Details Section ======= */}
    <div>
        <div>
            <div className="flex gap-20 w-[800px] m-auto font-lora">

                <p>NO</p>
                <p>Area</p>
                <p>Bedrooms</p>
                <p>Bathrooms</p>
                <p>Garden</p>
                <p>Availability</p>
            </div>
            <div className="w-[950px] m-auto border-t-2 border-gray-300 my-4"></div>
        </div>

        <ApartmentDetails />
    </div>

    {/* ======= Contact Section ======= */}
    <Contact  />

    {/*====== Footer Section ======= */}
    <Footer />
    </>
  )
}

export default Apartments