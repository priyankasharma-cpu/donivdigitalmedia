import React from "react";

// import image01 from "../images/Service/affiliate-marketing.png";
// import image02 from "../images/Service/email.png";
// import image03 from "../images/Service/web-development.png";
// import image04 from "../images/Service/SMS.png";
// import image05 from "../images/Service/Lead.png";
// import image06 from "../images/Service/Custmore.png";

const Solutions = () => {
  return (
    <section id="advertisers" class="advertisers-service-sec pt-5 pb-5">
      <div class="container">
        <div class="row">
          <div class="section-header text-center">
            <h2 class="fw-bold fs-1">
              Primary 
                      <span class="b-class-secondary"> Advertising </span>Methods
            </h2>
            <p class="sec-icon">
              <i class="fa-solid fa-gear"></i>
            </p>
          </div>
        </div>
        <div class="row mt-5 mt-md-4 row-cols-1 row-cols-sm-1 row-cols-md-3 justify-content-center">
          <div class="col">
            <div class="service-card">
              <div class="icon-wrapper">
                <img src="https://cdn-icons-png.freepik.com/256/6574/6574355.png?semt=ais_hybrid" alt="" />
              </div>
              <h3>Pay Per Call</h3>
              {/* <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Quisquam consequatur necessitatibus eaque.
              </p> */}
            </div>
          </div>
          <div class="col">
            <div class="service-card">
              <div class="icon-wrapper">
                <img src="https://cdn-icons-png.flaticon.com/512/7344/7344103.png" alt="" />
              </div>
              <h3>Cost Per Acquisition</h3>
              {/* <p>
                Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                Quisquam consequatur necessitatibus eaque.
              </p> */}
            </div>
          </div>
          <div class="col">
            <div class="service-card">
              <div class="icon-wrapper">
                <img src="https://cdn-icons-png.freepik.com/256/11131/11131694.png?semt=ais_incoming" alt="" />
              </div>
              <h3>Cost Per Lead</h3>
              <p></p>
            </div>
          </div>
          {/* <div class="col">
            <div class="service-card">
              <div class="icon-wrapper">
                <img src={image03} alt="" />
              </div>

              <h3>𝐖𝐞𝐛 𝐃𝐞𝐯𝐞𝐥𝐨𝐩𝐦𝐞𝐧𝐭</h3>
              <p></p>
            </div>
          </div>
          <div class="col">
            <div class="service-card">
              <div class="icon-wrapper">
                <img src={image05} alt="" />{" "}
              </div>
              <h3>𝐋𝐞𝐚𝐝 𝐆𝐞𝐧𝐞𝐫𝐚𝐭𝐢𝐨𝐧</h3>
              <p></p>
            </div>
          </div>
          <div class="col">
            <div class="service-card">
              <div class="icon-wrapper">
              <img src={image06} alt="" />
              </div>
              <h3>𝐒𝐨𝐜𝐢𝐚𝐥 𝐌𝐞𝐝𝐢𝐚 𝐌𝐚𝐧𝐚𝐠𝐞𝐦𝐞𝐧𝐭</h3>
              <p></p>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
