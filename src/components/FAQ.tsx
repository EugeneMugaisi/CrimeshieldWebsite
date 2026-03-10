import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What security services do you offer?",
      answer: "Crimeshield Security offers a comprehensive range of services including Executive Protection (VIP), Manned Guarding, Event Security, Risk Assessment, Canine (K9) Services, and Mobile Command Center operations."
    },
    {
      question: "Are your security personnel trained?",
      answer: "Yes, our personnel are highly trained professionals, many of whom have backgrounds in the military and police force. They undergo rigorous vetting and continuous training in tactical response and customer service."
    },
    {
      question: "Which areas do you cover?",
      answer: "While we are headquartered in Nairobi, we provide security solutions across the entire Kenyan landscape and have the capacity for regional operations in East Africa."
    },
    {
      question: "How do I get a quote for my security needs?",
      answer: "You can get a personalized quote by contacting us through our 'Get in Touch' button, calling our 24/7 hotline at +254 708 003 735, or emailing us at info@crimeshieldsecurity.org."
    },
    {
      question: "Do you provide emergency response?",
      answer: "Yes, we have 24/7 rapid response capabilities to handle any security emergencies for our contracted clients."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section section-padding">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h4 className="text-gold" style={{ letterSpacing: '3px', fontWeight: 'bold', marginBottom: '1rem' }}>FAQ</h4>
          <h2 className="section-title">FREQUENTLY ASKED <span className="text-gold">QUESTIONS</span></h2>
          <p className="section-subtitle">Find answers to common inquiries about our services and operations.</p>
        </div>

        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <div className="faq-icon">
                  {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
