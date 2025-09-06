import React from 'react';

const MainBody = () => {
  // --- Form submission logic ---
  const handleQuerySubmit = (e) => {
    e.preventDefault(); // Prevents the form from reloading the page
    alert('Thank you for your query! We will get back to you shortly.');
    e.target.reset(); // Resets the form fields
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
          <p>Since <strong>2019</strong>, Dwivedi Logistics has become a trusted leader in supply chain solutions. We are dedicated to providing reliable, efficient, and customer-focused services. By blending deep industry expertise with modern technology, we deliver seamless, end-to-end logistics that empower your business to thrive.</p>
        </div>
        <div className="about-stats">
          <div className="stat-item">
            <span className="stat-number">2019</span>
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
        
				<div className="about-features">
  <div className="feature-item">
    <div className="feature-icon">✈️</div>
    <h3>Air Freight</h3>
    <p>We offer fast and reliable air freight solutions for time-sensitive shipments, connecting you to global markets with speed and efficiency.</p>
  </div>
  <div className="feature-item">
    <div className="feature-icon">🚢</div>
    <h3>Sea Freight</h3>
    <p>Our cost-effective sea freight services are perfect for large or bulk shipments, providing dependable transport across the world's oceans.</p>
  </div>
  <div className="feature-item">
    <div className="feature-icon">🚚</div>
    <h3>Road Transport</h3>
    <p>With a robust network of ground transport, we ensure seamless domestic and cross-border delivery for all types of cargo.</p>
  </div>
  <div className="feature-item">
    <div className="feature-icon">🌐</div>
    <h3>Air / Sea Charters</h3>
    <p>For urgent or oversized cargo, our charter services provide dedicated air and sea vessels tailored to your specific requirements.</p>
  </div>
  <div className="feature-item">
    <div className="feature-icon">🛂</div>
    <h3>Customs Brokerage</h3>
    <p>Our expert team simplifies the customs process, ensuring compliance and swift clearance for all your import and export shipments.</p>
  </div>
</div>
      </section>

      {/* */}
      <section id="work" className="container">
        <h2>What Our Clients Say</h2>
        <div className="reviews-grid">
            <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"Flawless execution on our international shipment. The customs clearance was smoother than ever."</p>
                <h4>- Rohan Sharma</h4>
            </div>
            <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"Dwivedi Logistics is our go-to for all domestic freight. Reliable, timely, and excellent communication."</p>
                <h4>- Priya Singh</h4>
            </div>
            <div className="review-card">
                <div className="rating">★★★★☆</div>
                <p>"Great service and competitive pricing. A small delay once, but they handled it professionally."</p>
                <h4>- Ankit Patel</h4>
            </div>
            <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"The team is incredibly supportive and always available to answer questions. Highly recommended!"</p>
                <h4>- Sunita Rao</h4>
            </div>
             <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"They handled our fragile cargo with utmost care. Everything arrived in perfect condition."</p>
                <h4>- Vikram Mehta</h4>
            </div>
             <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"Their all-India network is impressive. We've never had an issue with remote deliveries."</p>
                <h4>- Neha Gupta</h4>
            </div>
             <div className="review-card">
                <div className="rating">★★★★☆</div>
                <p>"Very satisfied with their service. The online tracking system is a great feature."</p>
                <h4>- Sameer Khan</h4>
            </div>
             <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"The best price-to-service ratio we've found in the market. True professionals."</p>
                <h4>- Pooja Desai</h4>
            </div>
             <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"International trade can be complex, but they make it seem easy. Exceptional team."</p>
                <h4>- Arjun Kumar</h4>
            </div>
             <div className="review-card">
                <div className="rating">★★★★★</div>
                <p>"Fast, efficient, and trustworthy. We rely on them completely for our logistics needs."</p>
                <h4>- Kavita Iyer</h4>
            </div>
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
          <button type="submit" className="btn-submit">Submit Query</button>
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