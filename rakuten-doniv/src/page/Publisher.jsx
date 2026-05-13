import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import axios from "axios";

const Publisher = () => {
  const [formData, setFormData] = useState({
    UserName: "",
    LastName: "",
    Email: "",
    PhoneNumber: "",
    Address: "",
    Address2: "",
    City: "",
    State: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // Process formData
  //   console.log(formData);
  // };

  const [name, setName] = useState("");
  const [Lastname, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [Address, setAddress] = useState("");
  const [Address2, setAddress2] = useState("");
  const [City, setCity] = useState("");
  const [State, setState] = useState("");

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
        from_Lastname: Lastname,
        from_Email: Email,
        from_Address: Address,
        from_Address2: Address2,
        from_City: City,
        from_State: State,
        to_name: " ",
        message: message,
      },
    };
    try {
      const res = await axios.post(
       "https://api.emailjs.com/api/v1.0/email/send", data);
      console.log(res.data);
      setName("");
      setLastName("");
      setEmail("");
      
      setAddress("");
      setAddress2("");
      setCity("");
      setState("");
      setMessage("");
      console.log(data);
    } catch (error) {
      <br />;
      console.log(error);
    }
  };

  return (
    <div className="f-container">
      <form class="row  g-2  text-light " onSubmit={handleSubmit}>
        <div class="col-md-6">
          <label for="" class="form-label">
            UserName
          </label>
          <input
            name="UserName"
            // value={formData.companyName}
            value={name}
            onChange={(e) => setName(e.target.value)}
            class="form-control"
            id="inputEmail4"
            required
          />
        </div>
        <div class="col-md-6">
          <label for="" class="form-label">
            LastName
          </label>
          <input
            type="text"
            name="LastName"
            // value={formData.LastName}
            // onChange={handleChange}
            value={Lastname}
            onChange={(e) => setLastName(e.target.value)}
            class="form-control"
            id="inputPassword4"
            required
          />
        </div>

        <div class="col-md-6">
          <label for="inputEmail4" class="form-label">
            Email
          </label>
          <input
            type="email"
            name="Email"
            // value={formData.Email}
            // onChange={handleChange}
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            class="form-control"
            id="inputEmail4"
            required
          />
        </div>
        {/* <div class="col-md-6">
        <label for="" class="form-label">
          PhoneNumber
        </label>
        <input
          type="tel"
          name=" PhoneNumber"
          value={formData.PhoneNumber}
          onChange={handleChange}
          pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
          required
          class="form-control"
          id="inputPassword4"
        />
      </div> */}
        <div class="col-md-6">
          <label for="inputAddress" class="form-label">
            Address
          </label>
          <input
            type="text"
            name="Address"
            // value={formData.Address}
            // onChange={handleChange}
            value={Address}
            onChange={(e) => setAddress(e.target.value)}
            class="form-control"
            id="inputAddress"
            required
            placeholder="1234 Main St"
          />
        </div>
        <div class="col-md-6">
          <label for="inputAddress2" class="form-label">
            Address 2
          </label>
          <input
            type="text"
            name="Address2"
            // value={formData.Address2}
            // onChange={handleChange}
            value={Address2}
            onChange={(e) => setAddress2(e.target.value)}
            class="form-control"
            id="inputAddress2"
            required
            placeholder="Apartment, studio, or floor"
          />
        </div>
        <div class="col-md-6">
          <label for="inputCity" class="form-label">
            City
          </label>
          <input
            type="text"
            name="City"
            // value={formData.City}
            // onChange={handleChange}
            value={City}
            onChange={(e) => setCity(e.target.value)}
            class="form-control"
            id="inputCity"
            required
          />
        </div>
        <div class="col-md-4">
          <label for="inputState" class="form-label">
            State
          </label>

          <input
            type="text"
            name="State"
            // value={formData.State}
            // onChange={handleChange}
            value={State}
            onChange={(e) => setState(e.target.value)}
            class="form-control"
            id="inputState"
            required
          />
          {/* <select id="inputState" class="form-select">
      <option selected>Choose...</option>
      <option></option>
    </select> */}
        </div>
        {/* <div class="col-md-2">
    <label for="inputZip" class="form-label">Zip</label>
    <input type="text" class="form-control" id="inputZip"/>
  </div> */}
        <div class="col-12">
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="gridCheck" />
            <label class="form-check-label" for="gridCheck">
              Check me out
            </label>
          </div>
        </div>
        <div class="col-md-4">
          <button type="submit" class="btn btn-primary w-25">
            Sign in
          </button>
        </div>
      </form>
      <img
        id="publiser-pic-bot"
        src="https://images.pexels.com/photos/705164/computer-laptop-work-place-camera-705164.jpeg?auto=compress&cs=tinysrgb&w=600"
        alt=""
      />
    </div>
  );
};

export default Publisher;
