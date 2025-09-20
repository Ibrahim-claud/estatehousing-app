

const bannerText = ({isAboutPage, isContactPage, isBlogPage}) => {

  const currentText = ["About us","Contact us","Blog",]

  let text

  const bannerTextDisplay = () => {

    if(isAboutPage === true) {
      return text = currentText[0]
    }
    else if (isContactPage === true) {
      return text = currentText[1]
    }
    else if (isBlogPage === true) {
      return text = currentText[2]
    }
    else {
      return text
    }
  }

  bannerTextDisplay()
    
    
  

  return (
    <>
        <h1 className="w-[950px] m-auto font-lora text-[50px] mt-20">{text}</h1>
    </>
  )
}

export default bannerText