import React, { useState } from 'react';
import reviews from './reviews.json'
import services from './services.json'

const MainBody = () => {
  // State to manage form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // --- Form submission logic ---
  const handleQuerySubmit = async (e) => {
    e.preventDefault(); // Prevents the form from reloading the page
    setIsSubmitting(true);
    setSubmitMessage('');

    // IMPORTANT: Paste your Google Apps Script Web app URL here
    const scriptURL = 'https://script.google.com/macros/s/AKfycbysLjKtv8MVKVhNKC-B4FxY_ikJDA7UcmtJCKsUGR6oj6SrqH2BQJ5W8lfIx40njNESEQ/exec';

    const form = e.target;
    const formData = new FormData(form);
    
    // Convert FormData to a plain object
    const data = {};
    formData.forEach((value, key) => {
      data[key] = value;
    });

    try {
      const response = await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors', // Important for this type of request
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      setSubmitMessage('Success! Your query has been sent.');
      form.reset(); // Resets the form fields

    } catch (error) {
      console.error('Error!', error.message);
      setSubmitMessage('Error: Could not send your query. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* */}
      <main className="hero">
        <div className="hero-content">
          <h1>Connecting Continents, Delivering Trust.</h1>
          <p>Your premier partner for seamless logistics, both domestic and international.</p>
        </div>
      </main>

      {/* */}
      <section id="about" className="container">
        <h2>Your Trusted Partner in Logistics</h2>
        <div className="about-intro">
          <p>Since <strong>2018</strong>, Dwivedi Logistics has become a trusted leader in supply chain solutions. We are dedicated to providing reliable, efficient, and customer-focused services. By blending deep industry expertise with modern technology, we deliver seamless, end-to-end logistics that empower your business to thrive.</p>
        </div>
        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-number">2018</span>
            <span className="stat-label">Year Established</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">1000+</span>
            <span className="stat-label">Happy Clients Served</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">Global</span>
            <span className="stat-label">Reach & Network</span>
          </div>
        </div>
      </section>

      <section id="services" className="container">
        <h2>Our Core Services</h2>
        <div className="services-grid">
          {services.map((ele,key)=>(
          <div className="service-card" key={key}>
            <div className="service-icon">{ele.icon}</div>
            <h3>{ele.title}</h3>
            <p>{ele.description}</p>
          </div>
          ))}
        </div>
      </section>

      {/* */}
      <section id="work" className="container">
        <h2>What Our Clients Say</h2>
        <div className="reviews-grid">
          {reviews.map((ele,key)=>(
            <div className="review-card" key={key}>
                <div className="rating">{ele.rating}</div>
                <p>{ele.review}</p>
                <h4>- {ele.author}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* */}
      <section id="query" className="container">
        <h2>Send a Query</h2>
        <form className="query-form" onSubmit={handleQuerySubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email Address" required />
          <input type="text" name="from" placeholder="From (City/Port)" required />
          <input type="text" name="to" placeholder="To (City/Port)" required />
          <textarea name="description" placeholder="Describe your shipment needs..." rows="5" required></textarea>
           <button type="submit" className="btn-submit" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Query'}
          </button>
          
          {submitMessage && <p className="submit-message">{submitMessage}</p>}
        </form>
      </section>

      {/* */}
      <section id="contact" className="container">
        <h2>Contact Us</h2>
        <div className="contact-wrapper">
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps?q=28.597101,77.131127&hl=es;z=14&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }} /* Note the style conversion to an object */
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="contact-details">
            <h3>Get in Touch</h3>
            <p>
              <strong>Address:</strong><br />
              84 B LAL SINGH BUILDING FIRST FLOOR MAHIPALPUR 110037
            </p>
            <p>
              <strong>Email:</strong><br />
              <a href="mailto:ntsh1993@gmail.com">sales@dwivedilogistics.in
</a>
            </p>
            <p>
              <strong>Phone:</strong><br />
              <a href="tel:+918076154076">011 4405677</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default MainBody;