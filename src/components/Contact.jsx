import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { DevTool } from "@hookform/devtools"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


const Contact = () => {

  const [ error, setError] = useState(null)

  //--- From React Hook Form ---
  const { register, handleSubmit, formState, control, reset } = useForm()
  const { errors, isSubmitSuccessful} = formState



//===== Submit Form =====//
  const onSubmit = async (data) => {

    const apiUrl = '/api_contact/contactDetails'

    //--- Data object to be sent to server ---
    const contactDetails = {
      fullname: data.fullname,
      email: data.email,
  }

  //--- Send data to server --- 
  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contactDetails),
      
    })
    

    if (!response.ok) {
      throw new Error('Failed to submit contact details')
    }

    const result = await response.json()
    console.log("Contact details submitted successfully", result)
    
  }

catch (error) {
    console.error("Error submitting contact details", error)
     setError(error.message)
  }
  
}

//--- Reset form ---
useEffect (() => {
  if (isSubmitSuccessful) {
    reset({
      fullname: "",
      email: "",
      termsandconditions: false,
    })
    toast.success("Contact details submitted successfully")
  }
}, [isSubmitSuccessful, reset, toast])
    



  return (
    <>
    <div>
      <div className="font-lora my-32 flex gap-44 w-[950px]  m-auto">
        <p className="text-gray-600 text-xs">
          CONTACT
        </p>

        <div>
          <p className="font-bold">Contact Sales</p>
          <p className="mt-8">Drop us your email and we would contact you immediately</p>

          {/*===== Contact Form =====*/}
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-10 mt-10" noValidate>
            <div className="flex flex-col ">
              <label className="text-sm w-80" htmlFor="fullname">Full Name</label>
              <input 
              className="border-b border-black p-2 outline-none" 
              type="text" 
              {...register("fullname", {
                required: {
                  value: true,
                  message: "Full name is required"
                }
              })}/>

              <p className="text-red-500 text-xs mt-1">{errors.fullname?.message}</p>
            </div>

            <div className="flex flex-col">
              <label className="text-sm w-80" htmlFor="email">Email</label>
              <input 
              className="border-b border-black p-2 outline-none" 
              type="email" 
              {...register("email",
                {
                  required: {
                    value: true,
                    message: "Email is required"
                  },
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email address"
                  },
                  validate: (fieldValue) => {
                    return fieldValue !== "admin@example.com" || "This email is not allowed"
                  }

                })}/>

              <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
            </div>

            <div>
              <div className="flex">
                <input 
                className="w-4 h-4 border border-black checked:bg-black cursor-pointer" 
                type="checkbox" 
                {...register("termsandconditions",
                  {
                    required: {
                      value: true,
                      message: "You must accept the terms and conditions"
                    }
                  }
                )}/>

                <label className="text-sm ml-4" htmlFor="termsandconditions">I accept the Terms and Conditions</label>

              </div>
              <p className="text-red-500 text-xs mt-1">{errors.termsandconditions?.message}</p>

              <button className="border border-black mt-5 py-2 px-6 hover:bg-black hover:text-white">Submit</button>
              {error ? <p className="text-sm text-red-700 mt-4 border-l-4 border-red-700 bg-gray-400 p-2">{error}</p> : ""}
            </div>
          </form>
          {/* <DevTool control={control} /> */}
        </div>
      </div>
    </div>
    
    </>
  )
}

export default Contact