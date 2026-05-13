import axios from "axios";
import React, { useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import emailjs from "@emailjs/browser";

const Contact = () => {
  const [name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const serviceId = "service_wbo2h68";
    const templateId = "template_e2g0wcr";
    const publicKey = "CWxsuRi534FjWQTf-";
    const data = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        from_name: name,
        from_Email: Email,
        to_name: "vinod vishwakarma ",
        message: message,
      },
    };
    try {
      const res = await axios.post(
        "https://api.emailjs.com/api/v1.0/email/send",
        data
      );
      console.log(res.data);
      setName("");
      setEmail("");
      setMessage("");
      console.log(data);
    } catch (error) {
      <br />;
      console.log(error);
    }
  };

  return (
    <>
      <main id="main-content" role="main" itemScope="">
        <section className="b-page-header block  block--purple padding-large--top padding-large--bottom has-ichi">
          <div
            id="home-to-clr"
            className="b-page-header__bg-image"
            // style={{
            //   backgroundImage:
            //     "url(https://rakutenadvertising.com/wp-content/uploads/sites/2/2024/04/v3-GMT-6013_2024_Web_ContactUs_Background_02_Desktop.jpg)"
            // }}
          ></div>
          <div className="b-page-header__wrapper wrapper">
            <div className="b-page-header__content">
              <h1 className="b-page-header__title h1">Contact us</h1>
              <div className="b-page-header__divider divider bg-happy_yellow" />
              <div className="b-page-header__body">
                <p>
                  Got questions or need assistance? Reach out to us—our team is
                  here to help You!
                </p>
              </div>
            </div>
          </div>
          <svg
            viewBox="0 0 1440 117"
            xmlns="http://www.w3.org/2000/svg"
            className="ichi--white ichi"
          >
            <path
              d="M1440 117V1.12354L135.866 113.837C123.121 114.932 110.527 110.357 101.473 101.315L0 0V117H1440Z"
              fill="white"
            />
          </svg>
        </section>
        <section className="b-logo-carousel block block--white padding-small--top padding-large--bottom">
          <div className="contact">
          <div className="footer-main">
            <div className="contactfooter">
           
              {/* <div className="firstAD">
                <p>India Address</p>
                <p>Doniv Enterprises</p>
                <p>
                  <span  className="AD">Address</span>: 196, 2nd Floor, Doniv Digital Media ,Scheme No 78 Part-II, Near Daisy Dales School (CBSE) Indore, MP 452010
                </p>
                <p>
                  <span  className="AD">Email</span>: info@doniventerprises.com
                </p>
              </div> */}
              {/* <div className="b-text-with-media__slide-divider divider bg-happy_yellow"></div> */}
            
              <div className="secoundAD">
                {/* <p>USA Address</p> */}
                <p>Doniv Digital Media LLC</p>
                <p>
                  <span  className="AD">Address</span>: 1021 E Lincolnway, 6882, Cheyenne, WY
                  82001
                </p>
                <p>
                  <span  className="AD">Email</span>: info@donivdigitalmedia.com
                </p>
              </div>
            </div>
           
             <div className="form">
             
             <form className="form-detail" onSubmit={handleSubmit}>
               <input
                 className="input"
                 type="text"
                 required
                 placeholder="Enter your Name"
                 value={name}
                 onChange={(e) => setName(e.target.value)}
               
               />
               <input
                 className="input"
                 type="email"
                 required
                 placeholder="Enter Your Email"
                 value={Email}
                 onChange={(e) => setEmail(e.target.value)}
               
               />
               <textarea
                 type="text"
                 required
                 placeholder="Your Message Here..."
                 value={message}
                 onChange={(e) => setMessage(e.target.value)}
               />
               <button type="submit" className="form-btn">
                 <div class="svg-wrapper-1">
                   <div class="svg-wrapper">
                     <svg
                       xmlns="http://www.w3.org/2000/svg"
                       viewBox="0 0 24 24"
                       width="24"
                       height="24"
                     >
                       <path fill="none" d="M0 0h24v24H0z"></path>
                       <path
                         fill="currentColor"
                         d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                       ></path>
                     </svg>
                   </div>
                 </div>
                 <span>Send</span>
               </button>
             </form>
           </div>
          </div>
         
           
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
