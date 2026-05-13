import { Link } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import image15 from "../images/Service/TA.png";
// import image11 from "../images/Service/s.png"
import image13 from "../images/Service/Stend.png";
import image14 from "../images/Service/black.jpg";
// import image16 from "../images/Service/top.png";
import { useEffect, useState } from "react";

const Home = () => {
  const [countdown, setCountdown] = useState(1);

  useEffect(() => {
    if (countdown === 20) {
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown + 1);
    }, 300);

    return () => clearInterval(timer);
  }, [countdown]);

  return (
    <main id="main-content" role="main" itemScope="">
      <section
        id="Homebg-clr"
        className="b-homepage-header block block--no_media "
      >
        <div
          id="home-to-clr"
          className="b-homepage-header__primary  block--ichi b-homepage-header--ichi padding-large--top"
        >
          <div className="wrapper b-homepage-header__primary-columns">
            <div className="b-homepage-header__primary-columns--content">
              <h2 className="b-homepage-header__title h1">
                <span id="hero-section-f">
                  We specialize in business-to-consumer verticals ranging <br />{" "}
                  form :{" "}
                </span>{" "}
                <TypeAnimation
                  className="TypeAnimation"
                  sequence={[
                    "Credit Score Improvement ",
                    1000,
                    "Credit Monitoring ",
                    1000,
                    "Cybersecurity",
                    1000,

                    " Credit Repair",
                    1000,
                    "Debt Relief ",
                    1000,
                    "Government Programs",
                    1000,
                    "Nutraceuticals ",
                    1000,
                    "Seniors ",
                    1000,
                    "Weight Loss and More",
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </h2>

              <h4 className="b-homepage-header__title h3 ">
                Premier customer acquisition channel with in-house traffic
                capabilities. Our goal is to maximize monthly conversions for
                our clients while maintaining long-term relationships.
              </h4>
              <div className="b-homepage-header__description"></div>
              <div className="b-homepage-header__cta-wrapper">
                <Link to={"/contact"} className="a-btn-solid-white">
                  {" "}
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="b-homepage-header__media">
              {/* <img
                width={440}
                height={440}
                src="https://rakutenadvertising.com/wp-content/uploads/sites/2/2024/05/GMT-6006_2024_Web_Advertisers_Header_Desktop_01.png"
                className="crop--no_media"
                alt=""
              />{" "} */}
            </div>
          </div>
        </div>
      </section>

      <section className="block b-text-with-metrics block--white padding-large--top padding-large--bottom ">
        <div className="wrapper b-text-with-metrics__inner">
          <header className="b-text-with-metrics__content">
            <h2 className="b-text-with-metrics__title h2">
              Owned & Operated Publisher Channel With 100% Internal Customer
              Acquisition Capabilities
            </h2>
          </header>
          <div className="metrics b-text-with-metrics__metrics">
            <div className="c-metric b-text-with-metrics__metric">
              <div className="c-metric__inner">
                <p className="c-metric__metric text-blue">{countdown}+</p>
                <p className="c-metric__subtitle">
                  Years Experience In Affiliate Marketing
                </p>
              </div>
            </div>
            <div className="c-metric b-text-with-metrics__metric">
              <div className="c-metric__inner">
                <p className="c-metric__metric text-purple">55+</p>
                <p className="c-metric__subtitle">Active Affiliate Programs</p>
              </div>
            </div>
            <div className="c-metric b-text-with-metrics__metric">
              <div className="c-metric__inner">
                <p className="c-metric__metric text-sunset_orange">8+</p>
                <p className="c-metric__subtitle">
                  Business-To-Consumer Verticals
                </p>
              </div>
            </div>
            <div className="c-metric b-text-with-metrics__metric">
              <div className="c-metric__inner">
                <p className="c-metric__metric text-red">10+</p>
                <p className="c-metric__subtitle">Digital Ad Formats</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="block b-text-with-media show-animation padding-large--top padding-small--bottom block--white">
        <div className="wrapper">
          <div className="b-text-with-media__slide b-text-with-media__slide--left b-text-with-media__slide--image-small">
            <div
              className="b-text-with-media__slide-media"
              data-aos="zoom-in-right"
            >
              <img
                width={590}
                height={590}
                src={image13}
                className="attachment-full size-full"
                alt=""
              />{" "}
            </div>
            <div
              className="b-text-with-media__slide-content"
              data-aos="zoom-in-left"
            >
              <h3 className="b-text-with-media__slide-heading h2">
                Advanced and Scalable Customer Acquisition Methods
              </h3>
              <div className="b-text-with-media__slide-divider divider bg-island_aqua" />
              <div className="b-text-with-media__slide-body">
                <p>
                  We specialize in generating new customers for our growing
                  network of strategic advertisers through multiple channels.
                  These customer acquisition methods range from stand-alone
                  email, display based ad placements on our "Excellent Offers"
                  comparison site, TCPA compliant pay per call  (inbound
                  and live transfer), and call center cross-sell customer
                  engagement. We balance the ROI objectives of each affiliate
                  program with our own expectations on campaign performance to
                  forge long-term relationships with our growing network of
                  advertisers.{" "}
                </p>
            
                
              </div>
              <div className="b-text-with-media__slide-cta-wrapper">
                <Link to={"/contact"} className="a-btn-solid-purple">
                  {" "}
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          {/* <div className="b-text-with-media__slide b-text-with-media__slide--right b-text-with-media__slide--image-small">
            <div className="b-text-with-media__slide-media" data-aos="zoom-in">
              <img
                width={590}
                height={590}
                src={image14}
                className="attachment-full size-full"
                alt=""
              />{" "}
            </div>
            <div
              className="b-text-with-media__slide-content"
              data-aos="zoom-in-right"
            >
              <h3 className="b-text-with-media__slide-heading h2">
                Transforming Potential into Performance Through Strategic
                Networks
              </h3>
              <div className="b-text-with-media__slide-divider divider bg-island_aqua" />
              <div className="b-text-with-media__slide-body">
                <p>
                  We turn potentials into performance with strategic networking,
                  boosting your brand’s growth through key connections and
                  innovative approaches.
                </p>
              </div>
              <div className="b-text-with-media__slide-cta-wrapper">
                <Link className="a-btn-solid-purple" to={"/About"}>
                  Know More
                </Link>
              </div>
            </div>
          </div> */}
          {/* <div className="b-text-with-media__slide b-text-with-media__slide--left b-text-with-media__slide--image-small">
            <div
              className="b-text-with-media__slide-media"
              data-aos="zoom-in-left"
            >
              <img
                width={590}
                height={590}
                src={image15}
                className="attachment-full size-full"
                alt=""
              />{" "}
            </div>
            <div
              className="b-text-with-media__slide-content"
              data-aos="zoom-in-right"
            >
              <h3 className="b-text-with-media__slide-heading h2">
                Dedicated Professionals Fueling Our Vision.
              </h3>
              <div className="b-text-with-media__slide-divider divider bg-sunset_orange" />
              <div className="b-text-with-media__slide-body">
                <p>
                  Our team at Doniv Enterprises drives our success with
                  expertise and passion, turning innovative ideas into
                  exceptional results for your brand.
                </p>
              </div>
              <div className="b-text-with-media__slide-cta-wrapper">
                <Link className="a-btn-solid-purple" to={"/About"}>
                  Know More
                </Link>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      <section
        id="home-to-clr1"
        className="b-lead-form block  padding-large--top padding-large--bottom block--purple"
      >
        <div className="b-lead-form__wrapper">
          <header className="b-lead-form__content ">
            {/* <h1 className="b-lead-form__title t-hdr" id="bottom-text">
              Get in Touch
            </h1> */}
            <Link
              className="b-lead-form__title t-hdr"
              id="bottom-text"
              to={"/contact"}
            >
              <h1 className="b-lead-form__title t-hdr" id="bottom-text">
                Get in Touch
              </h1>
            </Link>
            <div className="b-lead-form__divider bg-sunset_orange" />
          </header>

          <section className="b-logo-carousel block block--white padding-small--top padding-large--bottom">
            <div className="contact">
              <div className="footer-main">
                <div className="contactfooter">
                  {/* <div className="firstAD">
                    <p>India Address</p>
                    <p>Doniv Enterprises</p>
                    <p>
                      <span className="AD">Address</span>: 196, 2nd Floor, Doniv
                      Digital Media ,Scheme No 78 Part-II, Near Daisy Dales
                      School (CBSE) Indore, MP 452010
                    </p>
                    <p>
                      <span className="AD">Email</span>:
                      info@doniventerprises.com
                    </p>
                  </div> */}
                  {/* <div className="b-text-with-media__slide-divider divider bg-happy_yellow"></div> */}

                  <div className="secoundAD">
                    {/* <p>USA Address</p> */}
                    <p>Doniv Digital Media LLC</p>
                    <p>
                      <span className="AD">Address</span>: 1021 E Lincolnway,
                      6882, Cheyenne, WY 82001
                    </p>
                    <p>
                      <span className="AD">Email</span>:
                      info@donivdigitalmedia.com
                    </p>
                  </div>
                </div>
                <div className="img-part">
                  <img
                    id="hight-img"
                    src="https://img.freepik.com/premium-photo/office-operator-with-headset-talking-with-clients_1029469-264078.jpg?w=900"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
};

export default Home;
