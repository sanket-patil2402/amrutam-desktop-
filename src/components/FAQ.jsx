import React, { useState } from 'react';
import './FAQ.css';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`faq-item ${isOpen ? 'open' : ''}`}>
            <div className="faq-question" onClick={() => setIsOpen(!isOpen)}>
                <span>{question}</span>
                <span className="faq-icon">
                    {isOpen ? '︿' : '﹀'}
                </span>
            </div>
            {isOpen && <div className="faq-answer">{answer}</div>}
        </div>
    );
};

const FAQ = () => {
    const faqData = [
        { question: "What types of consultations are available?", answer: "We provide three types of consultations - video, instant call and chat consultation." },
        { question: "Can I get refund for the wallet money?", answer: "Refund policy details..." },
        { question: "What is the Amrutam Forum?", answer: "Forum details..." },
        { question: "Can I pause the audio consultation?", answer: "Yes, you can pause..." },
        { question: "Is there a minimum duration for an audio consultation?", answer: "Minimum duration is..." },
        { question: "Can I get refund for the wallet money?", answer: "Duplicate question answer..." },
        { question: "What is the Amrutam Forum?", answer: "Duplicate question answer..." },
        { question: "Can I pause the audio consultation?", answer: "Duplicate question answer..." },
        { question: "Is there a minimum duration for an audio consultation?", answer: "Duplicate question answer..." },
    ];

    return (
        <div className="faq-section">
            <div className="faq-sub-nav">
                <div className="sub-nav-item active">Consultation</div>
                <div className="sub-nav-item">Wallet</div>
                <div className="sub-nav-item">Forum</div>
                <div className="sub-nav-item">Shop</div>
            </div>

            <div className="faq-container">
                {faqData.map((item, index) => (
                    <FAQItem key={index} question={item.question} answer={item.answer} />
                ))}
            </div>

            <div className="load-more-container">
                <button className="load-more-btn">
                    Load More <span>›</span>
                </button>
            </div>
        </div>
    );
};

export default FAQ;
