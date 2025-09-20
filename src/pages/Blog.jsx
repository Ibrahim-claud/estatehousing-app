//===== import Components =====//
import Navbar from "../components/Navbar"
import BannerText from "../components/bannerText"
import Footer from "../components/Footer"




const Blog = () => {
  return (
    <>
    {/*===== Navbar =====*/}
    <div>
      <Navbar isBorder={true}/>
    </div>

    {/*===== Banner Text =====*/}
    <div>
      <BannerText isBlogPage={true}/>
    </div>

    {/*===== Footer =====*/}
    <div>
      <Footer />
    </div>
    
    </>
  )
}

export default Blog