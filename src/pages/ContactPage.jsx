//===== import Components =====//
import Navbar from "../components/Navbar"
import BannerText from "../components/bannerText"
import Contact from "../components/Contact"
import Footer from "../components/Footer"
import HomeLocation from "../components/HomeLocation"



const ContactPage = () => {
  return (
    <>
    {/* ======= Navbar Section ======= */}
    <Navbar isBorder={true}/>

    {/* ======= BannerText Section ======= */}
      <BannerText isContactPage={true}/>

    {/* ======= About Section ======= */}
    <div className="font-lora mt-32">
        <div className="flex gap-44 w-[950px]  m-auto font-lora">
            <p className="text-gray-600 text-xs">
                CONTACT
            </p>

        
            <div className=" text-slate-800">
                <p className="font-bold text-xl mb-5">Address</p>
                <p>
                  Emil Hokins 14
                </p>
                <p>
                  2300, New York
                </p>
            </div>

            <div>
                <p className="font-bold text-xl mb-5">Phone</p>
                <p>
                  +123 456 7890
                </p>
                <p>
                  +123 654 9990
                </p>
            </div>
          </div>
      </div>

      {/* ======= Contact Section ======= */}
      <div className="mt-32">
        <Contact />
      </div>

      {/* ======= Map Section ======= */}
      <div className="mt-32">
        <HomeLocation />
      </div>

      {/* ======= Footer Section ======= */}
      <div className="mt-32">
        <Footer />
      </div>

    
    </>
  )
}

export default ContactPage