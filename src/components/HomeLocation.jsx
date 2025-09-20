

const HomeLocation = () => {
  return (
    <>
    <div className='1000<:w-[950px] m-auto mt-32 font-lora'>
        <div className='flex gap-44 ' >
            <p className='text-xs text-gray-600'>LOCATION</p>
            <div>
                <p className='font-bold text-lg'>We Have Offices Located all over Demark</p>

                <p className='mt-8'>Find our closest office, and visit us lets discuss your home and apartment test.</p>
            </div>
        </div>

        {/* ======= Location Map ======= */}
        <div>
        <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7759927.939543917!2d-7.288046962805902!3d54.758979044467246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x464b27b6ee945ffb%3A0x528743d0c3e092cd!2sDenmark!5e1!3m2!1sen!2sza!4v1745409270230!5m2!1sen!2sza" 
        width="100%" 
        height="350" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade"
        className="mt-20">

        </iframe>

        </div>
        
    </div>
    
    </>
  )
}

export default HomeLocation