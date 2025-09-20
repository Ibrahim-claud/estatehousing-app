import { Link, NavLink } from "react-router-dom"

const Navbar = ({isActive, isBorder}) => {

    const navFontColor =[
        {color: "white"},
        {color: "black"}
    ] 

    const navContactBorder =[ 
        {border: "1px solid black"},
        {border: "1px solid white"}
    ]


  return (
    <>
        <nav style={isActive ? navFontColor[0] : navFontColor[1]} className="hidden 1000<:flex justify-between items-center py-4 w-[950px] m-auto font-lora">
            <div >
                <Link to="/" className="text-2xl">Estate Apartments</Link>
            </div>

            <div className="flex gap-10">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/apartments">Apartments</NavLink>
                <NavLink to="/about">About Us</NavLink>
                <NavLink to="/blog">Blog</NavLink>
                    
            </div>

            <div  style={isBorder ? navContactBorder[0]: navContactBorder[1]} className="border py-2 px-4" >
                <NavLink to="/contact">Contact</NavLink>
            </div>
        </nav>
    
    </>
  )
}

export default Navbar