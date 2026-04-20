import React from "react";
import "../App.css";

const AboutUs = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <p>Making bus travel simple, affordable, and reliable</p>
      </div>

      <div className="about-section">
        <h2>Who We Are</h2>
        <p>
          Bus Reservation is an online bus booking platform designed to simplify
          the way people travel. We help users search buses, choose seats, and
          book tickets effortlessly with complete transparency.
        </p>
      </div>

      <div className="about-section">
        <h2>What We Offer</h2>
        <ul>
          <li>Easy bus search across routes</li>
          <li>Real-time seat availability</li>
          <li>Secure online booking</li>
          <li>Fast and simple payments</li>
          <li>Reliable customer support</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          To modernize bus travel by providing a reliable, secure, and
          user-friendly platform that ensures comfort and convenience for every
          traveler.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
