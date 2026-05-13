import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      <section
        id="Homebg-clr2"
        className="block b-text-with-media  padding-small--top padding-large--bottom block--purple"
      >
        <div id="home-to-clr1">
          <div className="b-text-with-media__slide b-text-with-media__slide--left b-text-with-media__slide--image-small">
            <div className="b-text-with-media__slide-media">
              {/* <img
                width={590}
                height={590}
                src=""
                className="attachment-full size-full"
                alt=""
              />{" "} */}
            </div>
            <div className="b-text-with-media__slide-content">
              {/* <h3 className="b-text-with-media__slide-heading h2">
                Your Trusted Partner in Affiliate Success - Doniv Enterprises
              </h3> */}

              <div id="about-para-sapce">
                <div id="about-para-sapce1">
                  <p className="c-metric__inner">
                    Welcome to Doniv Digital Media, a trusted customer
                    acquisition channel with over 20+ years experience in the
                    industry.{" "}
                  </p>

                  <p className="c-metric__inner">
We specialize in connecting customers with the right products and services at the right time. Advertisers can augment their customer acquisition efforts through our scalable platform. We operate on a pure performance basis, minimizing the risk to our partners. Feel free to message our team through the "Lets Connect" button. We'll evaluate your affiliate program for testing, and consider adding you to our network of strategic advertiser relationships.                  </p>

                  {/* <p className="c-metric__inner">
                 Advertisers can augment their customer acquisition efforts through our scalable platform. We operate on a pure performance basis, minimizing the risk to our partners. {" "}
                  </p> */}

                  {/* <p className="c-metric__inner">
                    Thank you for considering to Doniv Digital Media. We’re
                    excited to partner with you on your journey to support you
                    achieving your goals!{" "}
                  </p> */}
                </div>
              </div>
              <div className="b-text-with-media__slide-divider divider bg-happy_yellow" />
              <div className="b-text-with-media__slide-cta-wrapper">
                <Link to={"/contact"} className="a-btn-solid-white">
                  {" "}
                  Let's Connect
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
