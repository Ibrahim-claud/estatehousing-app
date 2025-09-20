//===== Import Components =====*/
import Navbar from "../components/Navbar"
import BannerText from "../components/bannerText"
import Contact from "../components/Contact"
import Footer from "../components/Footer"

const About = () => {


  // ======= Teams Object =======//
  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      position: "Founder & CEO",
      image: "src/assets/image/teamMember1.jpg"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "Senior Agent",
      image: "src/assets/image/teamMember2.jpg"
    },
    {
      id: 3,
      name: "Michael Brown",
      position: "Marketing Manager",
      image: "src/assets/image/teamMember3.jpg"
    } 
  ]



  return (
    <>
      <Navbar isBorder={true}/>
      <div>
        <BannerText  isAboutPage={true} />
      </div>
 
      <div className="font-lora mt-32">
        <div className="grid grid-cols-3 w-[950px]  m-auto font-lora">
            <p className="text-gray-600 text-xs">
                WHO WE ARE
            </p>

            <div className="col-span-2">
                <p className="font-bold text-xl"> 
                  We're passionate about helping our clients find their dream homes.
                </p>
                <p className="mt-10">
                  Whether you're looking for a copy apartment in the city or a sprawling estate in the country side, we are here to guide you every step of the way.
                </p>
            </div>
        </div>
    </div>



    {/* ======= Team Section ======= */}
    <div className="mt-20">
    <div className="font-lora ">
        <div className="grid grid-cols-3 w-[950px]  m-auto font-lora">
            <p className="text-gray-600 text-xs">
                TEAM
            </p>

            <div className="col-span-2">
                <p className="font-bold text-xl"> 
                  Team.
                </p>
                <p className="mt-10">
                  Our team of experienced agents dedicated to helping you navigate the complex world of real estate.
                </p>
            </div>
        </div>
    </div>
    </div>

    {/* ======= Team Pictures ======= */}

    <div className="grid grid-cols-3 gap-10 w-[950px] m-auto mt-20">
      {teamMembers.map((member) => (
        <div key={member.id} className="flex flex-col items-center">
          <img src={member.image} alt={member.name} className="w-72 h-72 mb-4" />
          <h3 className="text-lg font-bold">{member.name}</h3>
          <p className="text-gray-600">{member.position}</p>
        </div>
      ))}
    </div>

    {/* ======= Contact Section ======= */}
       
    <div className="mt-32">
      <Contact />
    </div>

    {/*====== Footer Section ======= */}
    <div className="mt-32">
      <Footer />
    </div>

    
    </>
  )
}

export default About