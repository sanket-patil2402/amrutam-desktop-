import React from 'react';
import message from '../assets/message.png';
import googleplay from "../assets/googleplay.png";
import appstore from '../assets/appstore.png';
import appphone from '../assets/app-phone.png';
import downloadcard from '../assets/downloadcard.png';
import engagementcard from '../assets/engagementcard.png';

import './AppDownload.css';

function AppDownload() {
    return (
        <section className="app-download-section">
            <div className="download-container">
                <div className="download-content">
                    <h2 className="download-title">Download Amrutam Ayurveda <br /> App Now</h2>
                    <p className="download-subtitle">
                        The Amrutam Ayurveda App is your one-stop app for all things Ayurveda!
                        Apart from mimicking the website, the app has added benefits
                    </p>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <img src={message}></img>
                            </div>
                            <p>Access To Prescriptions</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <img src={message}></img>
                            </div>
                            <p>Track Health Efficiently</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <img src={message}></img>
                            </div>
                            <p>Direct Chat With Doctors</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <img src={message}></img>
                            </div>
                            <p>In-App Reminders <br /> For Consultations</p>
                        </div>
                    </div>

                    <div className="store-buttons">
                        <button className="store-btn">
                            <img src={googleplay} alt="Google Play" />
                        </button>
                        <button className="store-btn">
                            <img src={appstore} alt="App Store" />
                        </button>
                    </div>
                </div>

                <div className="download-visuals">
                    <div className="circle-bg"></div>

                    <img src={engagementcard} className="floating-card-img engagement-img" alt="Engagement Stats" />

                    <div className="phone-mockup-wrapper">
                        <img src={appphone} className="phone-img" alt="Amrutam App" />
                    </div>

                    <img src={downloadcard} className="floating-card-img downloads-img" alt="Download Stats" />

                </div>
            </div>
        </section>
    );
};

export default AppDownload;
