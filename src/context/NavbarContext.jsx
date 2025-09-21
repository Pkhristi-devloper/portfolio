/* eslint-disable react/prop-types */
import { createContext, useState } from "react"
export const NavContext = createContext();

const NavbarContext = ({children}) => {
    const [showNavbar, setshowNavbar] = useState(false)
    let value = {
        showNavbar, setshowNavbar,
    }
  return (
    <div className="w-screen">
        <NavContext.Provider value={value}>
            {children}
        </NavContext.Provider>
    </div>
  )
}

export default NavbarContext