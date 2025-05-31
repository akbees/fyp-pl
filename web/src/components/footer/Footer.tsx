import "./footer.css";
import "../../index.css";
import {
  FaSquareInstagram,
  FaSquareFacebook,
  FaSquareXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <>
      <div className="footer container justifyContentSpaceAround darkBg topBorder">
        <div className="footerBlock">
          <p className="footerBlockTitle">Customer</p>
          <ul className="footerList primaryColor">
            <li>Privacy Policy</li>
            <li>Refund terms</li>
            <li>Claim Refund</li>
          </ul>
        </div>
        <div className="footerBlock">
          <p className="footerBlockTitle">Clients</p>
          <ul className="footerList primaryColor">
            <li>Advertise with us</li>
            <li>Our Pricing</li>
            <li>Why choose us</li>
          </ul>
        </div>
        <div className="footerBlock">
          <p className="footerBlockTitle">Company</p>
          <ul className="footerList primaryColor">
            <li>About Us</li>
            <li>Our Services</li>
            <li>Contact us</li>
          </ul>
        </div>
      </div>

      <div className="container rows alignItemsCenter darkBg ">
        <p className="textBold">Follow us on</p>
        <div className="socialIcons primaryColor">
          <a href="https://www.facebook.com/" target="_blank">
            <FaSquareFacebook />
          </a>
          <a href="https://www.instagram.com/" target="_blank">
            <FaSquareInstagram />
          </a>
          <a href="https://x.com/" target="_blank">
            <FaSquareXTwitter />
          </a>
        </div>
      </div>

      <div className="container justifyContentCenter darkBg topBorder">
        <p className="secondaryColor copyrightText">
          Copyright © 2025 program-locale.mu All rights reserved.
        </p>
      </div>
    </>
  );
};

export default Footer;
