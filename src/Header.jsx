import { useState } from "react";

function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header>
            <div
                className={`flex items-center justify-between px-6 md:px-16 h-20 fixed top-0 left-0 w-full z-[1000] transition-colors duration-300 
                ${open ? "bg-[#F72D57]" : "bg-white"}`}
            >


                {/* Hamburger (always on right when open) */}
                <button
                    className="absolute left-6 md:hidden w-10 h-10 flex flex-col justify-center items-center"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle navigation"
                    style={{ right: open ? "1.5rem" : "auto", left: open ? "auto" : "1.5rem" }}
                >
                    <span
                        className={`block w-7 h-1 rounded transition-all duration-300 
                        ${open ? "bg-white rotate-45 translate-y-2" : "bg-[#F72D57]"}`}
                    ></span>
                    <span
                        className={`block w-3 h-1 rounded !my-1 transition-all duration-300 !mr-3.5 
                        ${open ? "opacity-0" : "bg-[#F72D57]"}`}
                    ></span>
                    <span
                        className={`block w-7 h-1 rounded transition-all duration-300 
                        ${open ? "bg-white -rotate-45 -translate-y-2" : "bg-white"}`}
                    ></span>
                </button>

                {/* Cart icon (mobile) */}
                <span
                    className={`cart-icon md:hidden absolute top-1/2 transform -translate-y-1/2 transition-all duration-300 
    ${open ? "hidden" : "right-12"}`} // hidden when menu open, else right
                >
                    <svg
                        width="24"
                        height="24"
                        fill="none"
                        stroke="#222"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6" />
                    </svg>
                </span>



                {/* Logo (centered when open) */}
                <div
                    className={`flex-1 flex items-center transition-all duration-300 
  ${open ? "justify-center" : "justify-start !ml-[65px]"}`}
                >
                    <span
                        className={`font-praise text-3xl font-bold tracking-wide whitespace-nowrap
    ${open ? "text-white" : "text-[#F72D57] md:text-[#F72D57] max-md:text-[#F72D57]"}`}
                    >
                        Taste now
                    </span>
                </div>


                {/* Desktop nav */}
                <nav className="nav-bar flex items-center h-full">
                    <ul className="hidden md:flex items-center gap-8 list-none">
                        <li>
                            <a href="#" className="text-black text-base font-medium hover:text-[#F72D57]">
                                Home
                            </a>
                        </li>
                        <li>
                            <a href="#" className="text-black text-base font-medium hover:text-[#F72D57]">
                                About us
                            </a>
                        </li>
                        <li>
                            <a href="#" className="text-black text-base font-medium hover:text-[#F72D57]">
                                Blog
                            </a>
                        </li>
                        <li>
                            <a href="#" className="text-black text-base font-medium hover:text-[#F72D57]">
                                Contact us
                            </a>
                        </li>
                        <li>
                            <span className="cart-icon ml-2 flex items-center cursor-pointer">
                                <svg
                                    width="24"
                                    height="24"
                                    fill="none"
                                    stroke="#222"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="9" cy="21" r="1" />
                                    <circle cx="20" cy="21" r="1" />
                                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6" />
                                </svg>
                            </span>
                        </li>
                        <li>
                            <button className="signup-btn ml-2 bg-[#F72D57] text-white rounded-md px-7 py-2 !mr-5 font-medium hover:bg-white !hover:border-2  whitespace-nowrap">
                                Sign up
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>

            {/* Mobile nav */}
            <div
                className={`fixed top-20 left-0 w-full h-full bg-[#F72D57] shadow-md transition-all duration-300 z-[999] 
                ${open ? "block" : "hidden"} md:hidden`}
            >
                <ul className="flex flex-col items-center gap-6 py-8">
                    <li>
                        <a href="#" className="text-white text-lg font-medium hover:text-black">
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#" className="text-white text-lg font-medium hover:text-black">
                            About us
                        </a>
                    </li>
                    <li>
                        <a href="#" className="text-white text-lg font-medium hover:text-black">
                            Blog
                        </a>
                    </li>
                    <li>
                        <a href="#" className="text-white text-lg font-medium hover:text-black">
                            Contact us
                        </a>
                    </li>
                    <li>
                        <button className="signup-btn !bg-white !text-[#F72D57] rounded-md px-7 py-2 font-medium hover:bg-[#d81b46] hover:text-white whitespace-nowrap">
                            Sign up
                        </button>
                    </li>
                </ul>
            </div>
        </header>
    );
}

export default Header;
