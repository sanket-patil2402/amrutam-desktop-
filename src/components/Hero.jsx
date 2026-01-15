import React from 'react';
import './Hero.css';

function Hero(){
    return (
        <section>
        <div className="hero-section">
            <div className="hero-content">
                <h1 className="hero-title">FAQ</h1>
                <div className="search-container">
                    <button className="search-icon-btn">🔍</button>
                    <input
                        type="text"
                        placeholder="Search for any queries that you have"
                        className="search-input"
                    />
                    
                </div>
            </div>
           </div>
       
        </section>
    );
};

export default Hero;
