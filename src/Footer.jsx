import React from 'react';

const Footer = () => {
  
  const date = new Date()
  const year = date.getFullYear();
  
  return (
    <footer>
      <p>© {year} Dwivedi Logistics. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;