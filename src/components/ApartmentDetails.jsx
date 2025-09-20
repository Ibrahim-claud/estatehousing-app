import { useState, useEffect } from "react"

const ApartmentDetails = () => {
  const [apartment, setApartment] = useState([])

  useEffect(() => {
    fetchApartmentDetails()
  }
  , [])

  const fetchApartmentDetails = async () => {
    const apiURL = "/api_apartments/apartmentDetails"
    try {
      const response = await fetch(apiURL)
      const apartment_data = await response.json()
      setApartment(apartment_data)
      if (!response.ok) {
        throw new Error('Network response was not ok')
      }
    } catch (error) {
      console.error('There was a problem with the fetch operation:', error)
    }
  }


  return (
    <>
    {apartment.map((items) => (
      <div key={items.id}>
      <div  className="flex gap-20 w-[800px] m-auto font-lora my-5">
        <p>{items.id}</p>
        <p className="mr-7">{items.area}</p>
        <p className="mr-14">{items.bedrooms}</p>
        <p className="mr-12">{items.bathrooms}</p>
        <p>{items.garden}</p>
        <p>{items.availability}</p>
      </div>
      <div className="w-[950px] m-auto border-t-2 border-gray-300 my-4"></div>
      </div>
      
    ))}
    </>
  )
}

export default ApartmentDetails