import { useState } from "react";
import { RiCloseLine, RiMenu3Line } from "react-icons/ri"; // Importing the icons
import logo from "../assets/logo.webp";
import { LINKS } from "../constants/index"

export default function Navbar() {
    const [isOpen, setOpen] = useState(false);

    const toggleMenu = () => {
        setOpen(!isOpen);
    };

    return (
        <nav className="border-b-2">
            <div className="max-w-7xl mx-auto flex justify-between items-center py-8 px-4">
               
                <div className="pl-2">
                    <a href="#">
                        <img src={logo} width={150} height={15} alt="landingPage" />
                    </a>
                </div>

                <div className="md:hidden">
                    <button onClick={toggleMenu} className="text-2xl pr-2 focus:outline-none" aria-label={isOpen ? "Close menu" : "Open menu"}>
                        {isOpen ? <RiCloseLine /> : <RiMenu3Line />}
                    </button>
                </div>

                <div className="hidden md:flex space-x-8 md:space-x-4 pr-2" >
                    {LINKS.map((link,index)=>(
                        <a key={index} href={link.link} className="uppercase text-sm forn-medium">
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
            
            <div className={`${isOpen? "block":"hidden"} md:hidden absolute bg-neutral-50 w-full py-5 px-4 mt-2 border-b-4`}>
                {LINKS.map((link,index)=>(
                    <a key={index} href={link.link} className="uppercase text-lg forn-medium block py-2 tracking-wide">
                        {link.name}
                    </a>
                ))}
            </div>

        </nav>
    );
}
