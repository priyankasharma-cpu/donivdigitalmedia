

import { Link } from 'react-router-dom'
import React, { useState } from 'react';
import image07 from "../images/Service/LOGO-2.png"
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }

  };
  return (
    <>
 

<nav className='bar-clr'>
      <div className="left-side">
       {/* <img className='log' src="./images/Logo/go.png" alt="" />  */}
    {/* <h1 class="m-0">  𝑫𝒐𝒏𝒊𝒗 𝑬𝒏𝒕𝒆𝒓𝒑𝒓𝒊𝒔𝒆𝒔</h1> */}
    <Link to={"/"} onClick={closeMenu}><img className='log' src={image07} alt="Loading..." /> </Link>
      </div>

      <div className={`right-side ${isMenuOpen ? 'open' : ''}`}>
        <input id="checkbox" type="checkbox" onClick={toggleMenu} />
      
        <label isMenuOpen={isMenuOpen} className="toggle" htmlFor="checkbox">
          <div id="bar1" className="bars"></div>
          <div id="bar2" className="bars"></div>
          <div id="bar3" className="bars"></div>
        </label>

        <ul className={isMenuOpen ? 'show' : ''}>
          <li>
          <Link to={"/About"} onClick={closeMenu}><button id='clr' className="btn btn rounded-5 mx-1">About Us</button></Link>
          </li>
          <li>
          <Link to={"/solution"} onClick={closeMenu}><button id='clr' className="btn btn rounded-5 mx-1">Advertising Methods</button></Link>
          </li>        
          {/* <li>
          <Link to ={"/career"} onClick={closeMenu}><button  id='clr'    className="btn btn- rounded-5 mx-1">Career</button></Link>
          </li> */}
          <li>
          <Link to={"./contact"} onClick={closeMenu}><button  id='clr'    className="btn btn- rounded-5 mx-1">Contact</button></Link>
          </li>
          <li>
          <Link to={"./privacy"} onClick={closeMenu}><button  id='clr'    className="btn btn- rounded-5 mx-1"> Privacy </button></Link>
          </li>
          {/* <li>
          <Link to={"/service"} onClick={closeMenu}><button  id='clr'    className="btn btn- rounded-5 mx-1">Service</button></Link>
          </li> */}
          {/* <li>
          <Link to={"./publisher"} onClick={closeMenu}><button  id='clr'    className="btn btn- rounded-5  mx-1">Publisher</button></Link>
          </li>
          <li>
          <Link to={"./advertiser"} onClick={closeMenu}><button  id='clr'    className="btn btn- rounded-5  mx-1">Advertiser</button></Link>
          </li> */}
  {
     <li>
    
     
     
        </li>
  }
         
          <li>
          
          </li>
       
        </ul>
      </div>
    </nav>

   
    </>

)};

export default Navbar;
