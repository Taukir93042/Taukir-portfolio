import React from "react";
import theme from '../../assets/theme_pattern.svg'
import mail from '../../assets/mail_icon.svg'
import call from '../../assets/call_icon.svg'
import location from '../../assets/location_icon.svg'
import './Contact.css'
const Contact = () => {

  //start

const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "357b9c6c-c3d0-4d88-bb4d-3f1a54f279bd");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message)
    }
  };



  //end

  //.........................


  return (
    <div className="Contact-us" id="contact">
      <div className="mywork-title">
        <h2>Get in touch</h2>
        <img src={theme} alt="" />
      </div>
      <div className="contact-title">
        <div className="contact-left">
          <h2>Let's talk</h2>
          <p id="para">I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to on. You can contact anytime</p>
          <div className="img-div-container">
          <p><img src={mail} alt="" />mdkaifalam93042@gmail.com</p>
          <p><img src={call} alt="" />+9193-04242-540</p>
          <p><img src={location} alt="" />Delhi, India</p>
          </div>

        </div>
        <div className="contect-right">

          <form className="form-container" onSubmit={onSubmit}>

            <label htmlFor="name">Your Name</label> <br />
            <input type="text" placeholder="Enter Your Name" id="name" name="name"/> <br />


            <label htmlFor="email">Enter Your mail</label> <br />
            <input type="email" placeholder="Enter Your Email" name="email"/> <br />


            <label htmlFor="text">Write Your Message here</label><br />
            <textarea name="message" id="text" placeholder="Enter yor message" rows={7}></textarea>
            <br />
            <button className="contact-btn" type="submit">Submit Now</button>
          

          </form>

        </div>

      </div>
    </div>
  );
};

export default Contact;
