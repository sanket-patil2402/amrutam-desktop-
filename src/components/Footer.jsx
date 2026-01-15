import React from 'react';
import './Footer.css';

function Footer (){
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-col">
                    <h3>Get in touch</h3>
                    <p>support@amrutam.global</p>
                    <p>Amrutam Pharmaceuticals Pvt Ltd., Chitragupt Ganj, Nai Sadak, Lashkar, Gwalior - 474001</p>
                    <p>+91 9713171999</p>
                    <div className="social-icons">
                        <span>🔵</span>
                        <span>📷</span>
                        <span>🐦</span>
                        <span>👔</span>
                    </div>
                </div>

                <div className="footer-col">
                    <h3>Information</h3>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Terms and Conditions</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Privacy Policy for Mobile Apps</a></li>
                        <li><a href="#">Shipping and Returns Policy</a></li>
                        <li><a href="#">International Delivery</a></li>
                        <li><a href="#">For Businesses, Hotels and Resorts</a></li>
                    </ul>
                </div>

                <div className="footer-col newsletter">
                    <h3>Subscribe to our Newsletter and join Amrutam Family today!</h3>
                    <div className="subscribe-form">
                        <input type="email" placeholder="Your Email Address" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
