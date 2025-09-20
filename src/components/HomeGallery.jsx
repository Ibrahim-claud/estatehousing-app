import { useState, useEffect } from "react"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const HomeGallery = () => {
    const [galleryImages, setGalleryImages] = useState([])

    //----- Fetch Gallery Images-----

    useEffect(() => {
        fetchGalleryImages()
    }, [])

    const fetchGalleryImages = async () => {
        const apiURL = "/api_gallery/imageGallery"
        try {
            const response = await fetch(apiURL)
            const gallery_data = await response.json()
            setGalleryImages(gallery_data)
            if (!response.ok) {
                throw new Error('Network response was not ok')
            }
            const data = await response.json()
            setGalleryImages(gallery_data)
        }
        catch (error) {
            console.error('There was a problem with the fetch operation:', error)
        }
 
    }


    const settings = {
        dots: true,
        autoplay: true,
        infinite: true,
        speed: 500,
        slidesToShow: 5,
        slidesToScroll: 5,
      };

  return (
    <>
        <div className="  1000<:w-[950px] m-auto mt-32 flex gap-14 font-lora 900<:flex-col 900<:text-center  1000<:flex-row">
            <div>
            <h1 className="mt-10 text-gray-600 text-xs">
                GALLERY
            </h1>

            <p className="mt-5">
                Checkout our Gallery to get inspired
            </p>
            </div>
            
        <div className="flex gap-10 sm:flex-col md:flex-row 900<:justify-center" >
        {galleryImages.map((data) => (
            
            <div key={data.id} className="">
            
                <img src={data.imageUrl} className=" w-72 h-72" />
                 <p className="text-xs mt-4">{data.title}</p>
                 
            </div>
            
        )).slice(0, 3)}
       
        </div>
        </div>
    </>
  )
}

export default HomeGallery