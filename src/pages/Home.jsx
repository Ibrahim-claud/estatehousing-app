/*===== import components =====*/
import HomeGallery from "../components/HomeGallery";
import Navbar from "../components/Navbar"
import HomeLocation from "../components/HomeLocation";
import Footer from "../components/Footer";

/*===== import images =====*/
import ds_img from '../assets/image/ds-img.jpg'

/*===== import video =====*/
import React from 'react';
import videojs from 'video.js';
import HomeVideo from "../components/HomeVideo";


const Home = () => {
    const playerRef = React.useRef(null);

  const videoJsOptions = {
    controls: true,
    responsive: true,
    fluid: true,
    sources: [{
      src: 'https://ik.imagekit.io/ikmedia/example_video.mp4',
      type: 'video/mp4'
    }]
  };

  const handlePlayerReady = (player) => {
    playerRef.current = player;

    // You can handle player events here, for example:
    player.on('waiting', () => {
      videojs.log('player is waiting');
    });

    player.on('dispose', () => {
      videojs.log('player will dispose');
    });
  };


  return (
    
    <>
        {/* ======= Navbar Section ======= */}
    <div className="bg-[url('./assets/image/bg-img3.jpg')] bg-cover bg-center h-[500px] w-full bg-no-repeat bg-fixed">
        <Navbar isActive={true} isBorder={false}/>

        <div className="text-center text-6xl text-white font-lora pt-36">
            <h3>
                Unique Apartments
            </h3>
        </div>
    </div>

{/* ======= About Section ======= */}
    <div className="font-lora mt-32 ">
        <div className="flex gap-44 1000<:w-[950px]  m-auto font-lora 900<:flex-col 900<:gap-7 900<:text-center">
            <p className="text-gray-600 text-xs">
                ABOUT
            </p>

            <div>
                <p className="text-3xl font-bold ">The best place to find the best housing</p>
                <p className="text-3xl font-bold "> in your city - we are the best in the market </p>

                <div className="grid grid-cols-2 gap-7 mt-10 text-slate-800 900<:grid-cols-1 900<:mx-5">
                    <div>
                        <p>
                            Weather you are looking for a cozy apartment in the city 
                            or a sprawling estate in the countryside, we're here to 
                            guide you every step of the way. 
                        </p>
                    </div>

                    <div>
                        <p>
                            We pride ourselves on our commitment to excellence and our 
                            personalized approach to client service.
                            When you work with us, you can trust that we'll go above 
                            and beyond to make sure you're completely satisfied
                            with your real estate experience.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>

{/* ======= Video Section ======= */}
<div className="1000<:w-[950px] m-auto mt-32">
<HomeVideo options={videoJsOptions} onReady={handlePlayerReady} />
</div>

{/* ======= Gallery Section ======= */}
<div>
    <HomeGallery />
</div>  

{/* ======= The Houses ======= */}
<div className="w-[950px] m-auto mt-32 flex gap-44 font-lora">
    <div>
        <p className="text-gray-600 text-xs">
            HOUSES
        </p>
    </div>

    <div>
        <p className="text-xl font-bold mb-10">
            Most Popular metrics
        </p>

        <p>
            Our clients are mainly looking for this specifics.
        </p>

        <div className="grid grid-cols-2 gap-20 mt-10">

            <div className="border-t-2 border-gray-300 pt-5 pr-40">
                <p className="text-6xl">250</p>
                <p className="text-xs">Square Metres</p>
            </div>

            <div className="border-t-2 border-gray-300 pt-5 pr-40">
                <p className="text-6xl">5</p>
                <p className="text-xs">Bedrooms</p>
            </div>

            <div className="border-t-2 border-gray-300 pt-5 pr-40">
                <p className="text-6xl">3</p>
                <p className="text-xs">floor</p>
            </div>

            <div className="border-t-2 border-gray-300 pt-5 pr-40">
                <p className="text-6xl">2</p>
                <p className="text-xs">Bathrooms</p>
            </div>
 
        </div>
    </div>
</div>

{/* ======= Discover ======= */}

<div className="1000<:w-[950px] m-auto my-32 flex gap-28 font-lora 900<:flex-col-reverse 900<:gap-2">
    <img src={ds_img} className="w-full" alt="" />

    <div className="900<:text-center">
        <p className="text-gray-600 text-xs">
            DISCOVER
        </p>

        <p className="mt-7">
            Hundreds of modern homes and apartments are waiting for you to discover!
        </p>

        <p className="mt-20 900<:my-5 text-sm text-gray-800">
            This are homes and apartments are finished with the highest quality materials and modern design.
        </p>
    </div>
</div>

{/* ======= Partners ======= */}
<div className="w-[950px] m-auto flex gap-44 font-lora">
    <div>
        <p className="text-gray-600 text-xs">
            PARTNERS
        </p>
        <p className="mt-7">
            <p>We combine our extensive knowledge</p> <p>of the local market with our strong </p> 
            <p>negotiation skills to help you</p> get the best possible deal.
        </p>
    </div>

    <div className="grid grid-cols-3 gap-20 mt-10 mr-10 font-bold">
        <p>PARTNER 1</p>

        <p>PARTNER 2</p>

        <p>PARTNER 3</p>

        <p>PARTNER 4</p>

        <p>PARTNER 5</p>

        <p>PARTNER 6</p>
    </div>
</div>

{/* ======= Location ======= */}
<HomeLocation />

{/* ======= Footer ======= */}
<Footer />
        
        

        
        
    </>
  )
}

export default Home